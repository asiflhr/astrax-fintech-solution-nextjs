import Layout from "@/components/layout/Layout";
import Section2 from "@/components/sections/about/Section2";
import Section3 from "@/components/sections/home/Section3";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
import Section6 from "@/components/sections/home/Section6";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our Services" current_page="Our Services" />
                <Section2 bg="" />
                <Section3 />
                <Section6 />
                <Section7 />
            </Layout>
        </>
    );
}
