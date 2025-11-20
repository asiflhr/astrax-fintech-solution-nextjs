import Breadcrumb from "@/components/elements/Breadcrumb";

interface PageHeaderProps {
    title: string;
    current_page: string;
}

export default function PageHeader({ title, current_page }: PageHeaderProps) {
    return (
        <>
            {/*fintech-solution section header*/}
            <section className="fintech-solution-section-header">
                <div className=" position-relative pt-lg-120 pt-200 pb-md-0 pb-10 bg-light-2 m-3 rounded-4 overflow-hidden">
                    <div className="position-absolute top-0 start-0 end-0 bottom-0 mt-3 me-3">
                        <img className="w-100 h-100" src="assets/imgs/pages/fintech-solution/page-child/img-dot.png" alt="AstraX" />
                    </div>
                    <div className="container position-relative z-1 text-center pb-100">
                        <div className="position-relative z-1">
                            <h1 className="ds-1 text-anime-style-2 mb-3">{title}</h1>
                            <Breadcrumb page={current_page} />
                        </div>
                        <div className="position-absolute top-0 start-50 z-0" data-aos="fade-up">
                            <div className="bg-circle" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
