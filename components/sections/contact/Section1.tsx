import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*fintech-solution-contact section 1*/}
            <section className="fintech-solution-contact-section-1 py-120 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="d-flex flex-wrap align-items-center justify-content-between">
                                <div className="w-md-50 w-100 mb-5" data-aos="fade-up" data-aos-delay={0}>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <img src="assets/imgs/pages/fintech-solution/icons/icon-7.svg" alt="AstraX" />
                                        <h6 className="fs-18 mb-0">Call Us</h6>
                                    </div>
                                    <Link href="#" className="text-secondary">
                                        (+2) - 345 6789
                                    </Link>
                                </div>
                                <div className="w-md-50 w-100 mb-5" data-aos="fade-up" data-aos-delay={200}>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <img src="assets/imgs/pages/fintech-solution/icons/icon-8.svg" alt="AstraX" />
                                        <h6 className="fs-18 mb-0">Mail Address</h6>
                                    </div>
                                    <Link href="#" className="text-secondary">
                                        contact@astrax.io
                                    </Link>
                                </div>
                                <div className="w-md-50 w-100 mb-5" data-aos="fade-up" data-aos-delay={400}>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <img src="assets/imgs/pages/fintech-solution/icons/icon-9.svg" alt="AstraX" />
                                        <h6 className="fs-18 mb-0">Working Hours</h6>
                                    </div>
                                    <p className="text-secondary mb-0">
                                        Mon To Fri, <br />
                                        9:00 AM to 8:00 PM
                                    </p>
                                </div>
                                <div className="w-md-50 w-100 mb-5" data-aos="fade-up" data-aos-delay={600}>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <img src="assets/imgs/pages/fintech-solution/icons/icon-10.svg" alt="AstraX" />
                                        <h6 className="fs-18 mb-0">Office Address</h6>
                                    </div>
                                    <Link href="#" className="text-secondary">
                                        123 Main Street, Springfield <br />
                                        Illinois, 62701, USA
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="card-contact-2 bg-light-2 rounded-4 p-lg-5 p-4 border-top border-white border-opacity-10 wow img-custom-anim-top">
                                <h6 className=" text-anime-style-2">Send Us Message</h6>
                                <p className=" wow img-custom-anim-top text-opacity-50 mb-4">Feel free to fill up the form and our team will get back to you within 24 hours.</p>
                                <form action="#" className="d-flex flex-column gap-3">
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <input type="text" className="form-control p-3 rounded-4 border-0" placeholder="First Name" aria-label="first-name" />
                                        </div>
                                        <div className="col-md-6">
                                            <input type="text" className="form-control p-3 rounded-4 border-0" placeholder="Last Name" aria-label="last-name" />
                                        </div>
                                    </div>
                                    <input type="email" className="form-control p-3 rounded-4 border-0 bg-secondary-3" placeholder="Enter your email address" aria-label="email" />
                                    <textarea className="form-control p-3 rounded-4 border-0" placeholder="Message" aria-label="Message" defaultValue={""} />
                                    <div className="d-inline-block ms-auto" data-aos="fade-up" data-aos-delay={200}>
                                        <button type="submit" aria-label="submit" className="btn btn-primary mt-4 hover-up">
                                            <span className="text-white">Submit Now</span>
                                            <img src="assets/imgs/pages/fintech-solution/icons/arrow-right-w.svg" alt="AstraX" />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="row pt-120">
                        <div className="col-12 wow img-custom-anim-top">
                            <div className="contact-map border rounded-4 overflow-hidden">
                                <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25279991725!2d-74.1444877707482!3d40.697631233381586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2zVGjDoG5oIHBo4buRIE5ldyBZb3JrLCBUaeG7g3UgYmFuZyBOZXcgWW9yaywgSG9hIEvhu7M!5e0!3m2!1svi!2s!4v1729152035449!5m2!1svi!2s" width={600} height={450} style={{ border: "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
