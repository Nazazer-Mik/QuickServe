import { HttpException } from "@/exceptions/httpException";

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
      const key = Number(k) as keyof typeof FACTORIO_REGEXPS;
      if (logs.match(FACTORIO_REGEXPS[key])) {
        progress = key;
      }
    }

    return progress;
  }

  public static getFactorioLink(logs: string) {
    const errorMsg = 'Could not find Factorio link in logs.';
    const str = logs.match(FACTORIO_REGEXPS[100]);
    if (!str || !str[0]) {
      throw new HttpException(500, errorMsg);
    }

    const addr = str[0].match(FACTORIO_IP_PORT_MASK);
    if (!addr || !addr[0]) {
      throw new HttpException(500, errorMsg);
    }

    return addr[0];
  }
}

export default ProgressLoad;
