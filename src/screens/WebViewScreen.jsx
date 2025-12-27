import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Linking,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import Constants from "expo-constants";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const DEFAULT_WEB_URL = "https://annetom.com/";
const BRAND_NAME = "Anne & Tom";

export default function WebViewScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loadError, setLoadError] = useState(null);

  const webviewRef = useRef(null);
  const webUrl =
    Constants.expoConfig?.extra?.webUrl ??
    Constants.manifest?.extra?.webUrl ??
    DEFAULT_WEB_URL;
  const isWebPlatform = Platform.OS === "web";

  useEffect(() => {
    if (Platform.OS !== "android") return;

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (webviewRef.current) {
          if (canGoBack) {
            webviewRef.current.goBack();
          } else {
            webviewRef.current.reload();
          }
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, [canGoBack]);

  const handleReload = () => {
    setLoadError(null);
    if (webviewRef.current) {
      webviewRef.current.reload();
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      {isWebPlatform ? (
        <SafeAreaView edges={["top", "bottom"]} style={styles.webFallback}>
          <Text style={styles.fallbackTitle}>{BRAND_NAME}</Text>
          <Text style={styles.fallbackBody}>
            O WebView não é suportado no navegador. Abra o site diretamente para continuar.
          </Text>
          <Pressable style={styles.openLink} onPress={() => Linking.openURL(webUrl)}>
            <Text style={styles.openLinkText}>Abrir site</Text>
          </Pressable>
        </SafeAreaView>
      ) : (
        <SafeAreaView edges={["top", "bottom"]} style={styles.container}>
          {isLoading && (
            <View style={styles.loaderContainer}>
              <Text style={styles.brandTitle}>{BRAND_NAME}</Text>
              <Text style={styles.brandSubtitle}>Carregando a experiência...</Text>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}

          {loadError && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{loadError}</Text>
              <Pressable style={styles.reloadButton} onPress={handleReload}>
                <Text style={styles.reloadText}>Recarregar</Text>
              </Pressable>
            </View>
          )}

          <WebView
            ref={webviewRef}
            source={{ uri: webUrl }}
            onLoadStart={() => {
              setIsLoading(true);
              setLoadError(null);
            }}
            onLoadEnd={() => setIsLoading(false)}
            onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
            onError={(event) => {
              setLoadError(event.nativeEvent.description ?? "Erro ao carregar a página.");
              setIsLoading(false);
            }}
            onHttpError={(event) => {
              setLoadError(event.nativeEvent.description ?? "Erro HTTP ao carregar.");
              setIsLoading(false);
            }}
            javaScriptEnabled
            domStorageEnabled
            style={styles.webview}
          />
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  webview: {
    flex: 1,
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.85)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  brandTitle: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: 1,
    textAlign: "center",
    marginBottom: 8,
  },
  brandSubtitle: {
    color: "#d0d0d0",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  errorContainer: {
    position: "absolute",
    top: 120,
    left: 16,
    right: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.7)",
    zIndex: 2,
    alignItems: "center",
  },
  errorText: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  reloadButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#1f8ef1",
    borderRadius: 8,
  },
  reloadText: {
    color: "#fff",
    fontWeight: "600",
  },
  webFallback: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  fallbackTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  fallbackBody: {
    color: "#ccc",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 20,
  },
  openLink: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: "#1f8ef1",
    borderRadius: 8,
  },
  openLinkText: {
    color: "#fff",
    fontWeight: "600",
  },
});
