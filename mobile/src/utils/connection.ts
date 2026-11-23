// Conexiunea la internet. Muzica și poveștile sunt în aplicație și merg și fără internet;
// videoclipurile (YouTube) și magazinul au nevoie de internet.
import NetInfo, { useNetInfo } from "@react-native-community/netinfo";

/** true cât timp avem internet. La pornire, până aflăm, presupunem că da (fără „clipiri”). */
export function useOnline() {
  const net = useNetInfo();
  return net.isConnected !== false && net.isInternetReachable !== false;
}

/** „Reîncearcă”: verifică din nou conexiunea. */
export function retryConnection() {
  return NetInfo.refresh();
}
