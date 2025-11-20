import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*fintech-solution-services-details section 2*/}
            <section className="fintech-solution-services-details-section-2 position-relative overflow-hidden pb-120 @@bg">
                <div className="container">
                    <div className="text-center mb-7">
                        <div className="d-flex align-items-center justify-content-center gap-3">
                            <span className="small-line" />
                            <span className="btn-text text-primary">OUr Services</span>
                            <span className="small-line" />
                        </div>
                        <h2 className="mt-3 text-dark text-anime-style-2">Embrace the&nbsp;future&nbsp;of finance.</h2>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={0}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <div className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-1.png" alt="AstraX" />
                                </div>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Innovation</h6>
                                <p>Drag a "Text Editor" widget from the sidebar and drop it into the desired section or column on your page.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <div className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-2.png" alt="AstraX" />
                                </div>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Integration</h6>
                                <p>Design your page in real time and see the results instantly. Create an customize your all landing pages.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <div className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-3.png" alt="AstraX" />
                                </div>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Security</h6>
                                <p>Developers can easily combine Divi's visual design controls with their own custom CSS, Quip interface is best.</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
