//Descending order
const FACTORIO_REGEXPS = {
  100: /Own address is IP ADDR:\(\{(\d{1,3}(?:\.\d{1,3}){3}):(\d+)\}\) \(confirmed by pingpong(\d+)\)/,
  85: /Hosting game at IP ADDR/,
  75: /exec runuser -u factorio -g factorio -- \/opt\/factorio\/bin\/x64\/factorio --port/,
  50: /Goodbye/,
  25: /runuser -u factorio -g factorio -- \/opt\/factorio\/bin\/x64\/factorio --create/,
  5: /readlink -f \/docker-entrypoint.sh/,
};
const FACTORIO_IP_PORT_MASK = /(\d{1,3}(?:\.\d{1,3}){3}:\d+)/;

class ProgressLoad {
  public static getFactorioProgress(logs: string) {
    let progress = 0;

    for (const k in FACTORIO_REGEXPS) {
      if (logs.match(FACTORIO_REGEXPS[k])) {
        progress = Number(k);
      }
    }

    return progress;
  }

  public static getFactorioLink(logs: string) {
    const str = logs.match(FACTORIO_REGEXPS[100]);
    const addr = str[0].match(FACTORIO_IP_PORT_MASK);
    return addr[0];
  }
}

export default ProgressLoad;
