import { testRoute } from "@/components/test/TestPage";

const route = testRoute("speaking");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
