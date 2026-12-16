/** One shared import of the Motion DOM features, loaded after first paint. */
export const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);
