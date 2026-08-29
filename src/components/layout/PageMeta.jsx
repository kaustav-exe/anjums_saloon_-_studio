import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoConfig } from "../../config/seo";

/**
 * PageMeta — sets document title and meta description per route.
 * No external library needed — direct DOM manipulation.
 */
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const config = seoConfig[pathname] || seoConfig["/"];

    // Title
    document.title = config.title;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", config.description);
  }, [pathname]);

  return null;
}
