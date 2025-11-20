import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/project-details/Section1";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Project Details" current_page="Project Details" />
                <Section1 />
                <Section7 />
            </Layout>
        </>
    );
}
