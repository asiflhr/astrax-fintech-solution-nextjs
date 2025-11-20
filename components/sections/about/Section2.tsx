import Link from "next/link";

export default function Section2({ bg }: any) {
    return (
        <>
            {/*fintech-solution-about section 2*/}
            <section className={`fintech-solution-about-section-2 position-relative overflow-hidden py-120 ${bg}`}>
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
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-1.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Innovation</h6>
                                <p>Drag a "Text Editor" widget from the sidebar and drop it into the desired section or column on your page.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-2.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Integration</h6>
                                <p>Design your page in real time and see the results instantly. Create an customize your all landing pages.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-3.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Security</h6>
                                <p>Developers can easily combine Divi's visual design controls with their own custom CSS, Quip interface is best.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={0}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-4.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Responsive Editing</h6>
                                <p>Quip Building beautiful responsive websites is easy. Divi is responsive by nature &amp; also gives full control.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-5.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Copy/Paste Design</h6>
                                <p>Quip Save and manage unlimited custom designs. Easily re-use them to jump-start new home pages.</p>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                            <Link href="/services-details" className="card-finance bg-white text-center py-5 px-6 hover-up d-block">
                                <span className="icon-shape icon-70 rounded-circle border">
                                    <img src="assets/imgs/pages/fintech-solution/icons/icon-6.png" alt="AstraX" />
                                </span>
                                <h6 className="fs-22 mt-3 text-anime-style-2">Global Element Styles</h6>
                                <p>Manage your entire website's design using global elements and website-wide design settings.</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
