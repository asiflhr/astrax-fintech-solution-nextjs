import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog-details/Section1";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Blog Details" current_page="Blog Details" />
                <Section1 />
                <Section7 />
            </Layout>
        </>
    );
}
