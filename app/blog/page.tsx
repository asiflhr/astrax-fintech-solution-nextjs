import Pagination from "@/components/elements/Pagination";
import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog/Section1";
import Section2 from "@/components/sections/blog/Section2";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our Blog" current_page="Our Blog" />
                <Section1 />
                <Pagination />
                <Section2 />
            </Layout>
        </>
    );
}
