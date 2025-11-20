import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/about/Section1";
import Section2H from "@/components/sections/home/Section2";
import Section2 from "@/components/sections/about/Section2";
import Section3 from "@/components/sections/about/Section3";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="About Us" current_page="About Us" />
                <Section2H />
                <Section1 />
                <Section2 bg="bg-light-2" />
                <Section3 />
                <Section7 />
            </Layout>
        </>
    );
}
