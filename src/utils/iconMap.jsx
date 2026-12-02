import * as Fa from "react-icons/fa";
import * as Si from "react-icons/si";

export function getIcon(name, fallback = "FaCode") {
  return Fa[name] || Si[name] || Fa[fallback] || Fa.FaCode;
}
