export default function Section1() {
    return (
        <>
            {/*fintech-solution-about section 1*/}
            <section className="fintech-solution-about-section-1 pb-120">
                <div className="container wow img-custom-anim-top">
                    <div className="position-relative bg-primary rounded-4 overflow-hidden py-7 bg-dot" data-background="assets/imgs/pages/fintech-solution/page-child/img-dot-2.png">
                        <div className="circle position-absolute bottom-0 start-100 translate-middle-x" />
                        <div className="row g-4">
                            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={0}>
                                <div className="item text-center">
                                    <h2 className="count mb-0 text-white">
                                        <span className="odometer text-nowrap" data-count={50} />
                                        M+
                                    </h2>
                                    <p className="mb-0 text-white">Consulting Solution</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={200}>
                                <div className="item text-center">
                                    <h2 className="count mb-0 text-white">
                                        <span className="odometer text-nowrap" data-count={80} />+
                                    </h2>
                                    <p className="mb-0 text-white">Complete Cases</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={400}>
                                <div className="item text-center">
                                    <h2 className="count mb-0 text-white">
                                        <span className="odometer text-nowrap" data-count={564} />K
                                    </h2>
                                    <p className="mb-0 text-white">Happy Customer</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={600}>
                                <div className="item text-center">
                                    <h2 className="count mb-0 text-white">
                                        <span className="odometer text-nowrap" data-count={77} />K
                                    </h2>
                                    <p className="mb-0 text-white">Expert Consultant</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
