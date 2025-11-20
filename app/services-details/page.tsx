import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/services-details/Section1";
import Section2 from "@/components/sections/services-details/Section2";
import Section6 from "@/components/sections/home/Section6";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Service Details" current_page="Service Details" />
                <Section1 />
                <Section2 />
                <Section6 pt="pt-0" />
                <Section7 />
            </Layout>
        </>
    );
}
