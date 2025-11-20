import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*fintech-solution-project-details section 1*/}
            <section className="fintech-solution-project-details-section-1 py-120 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 pe-lg-5 mb-lg-lg-0 mb-8">
                            <div className="block-search p-4 bg-light-2 rounded-4 mb-4">
                                <h6 className="text-anime-style-2">Search</h6>
                                <form className="input-group mt-3" data-aos="zoom-in" data-aos-delay={0}>
                                    <input type="text" className="form-control border-0" placeholder="Enter Your Keywords" aria-label="Enter Your Keywords" aria-describedby="button-addon2" />
                                    <button aria-label="search" type="submit" className="bg-primary rounded-3 p-3 border-0 rounded-end-2" id="button-addon2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                            <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.998 2 11C2 6.032 6.032 2 11 2C15.998 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" fill="white" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                            <div className="p-5 bg-light-2 rounded-4 wow img-custom-anim-top">
                                <h6 className="mb-4 text-anime-style-2">Project Details</h6>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Category:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-bold mb-0 text-dark">Tax Consulting</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Client:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-bold mb-0 text-dark">James Anderson</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Location:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-bold mb-0 text-dark">New York, USA</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Value:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-bold mb-0 text-dark">$50.00K</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Website:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-bold mb-0 text-dark">www.advicx.com</p>
                                    </div>
                                </div>
                                <div className="row align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Share:</h6>
                                    </div>
                                    <div className="col-8">
                                        <ul className="social-icons list-unstyled d-flex mb-0">
                                            <li>
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                                            <path d="M80 299.3V512H199V299.3h86.5l18-97.8H199V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                            <path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                            <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8 ms-lg-auto">
                            <img className="rounded-4 mb-5" data-aos="zoom-in" src="assets/imgs/pages/fintech-solution/page-child/img-2.png" alt="AstraX" />
                            <h4 className="mb-3 mt-4 text-anime-style-3">Fintech Innovation In Action</h4>
                            <p className="wow img-custom-anim-top">In today’s fast-evolving financial landscape, risk management is more critical than ever. Our Risk Management Solutions provide businesses with AI-powered tools to detect, analyze, and mitigate financial risks in real time. From fraud detection and regulatory.</p>
                            <h5 className="mb-3 mt-4 text-anime-style-3">New Opportunities Tailored Strategic Planning</h5>
                            <p className="wow img-custom-anim-top">Every business is unique, and so are the challenges an opportunities it faces. Our on the tailored best Strategic Planning services are designed to help you unlock new avenues for growth and success. We don’t believe in one-size-fits-all solutions; instead, we take.</p>
                            <ul className="list-unstyled d-flex flex-wrap gap-3 mt-5">
                                <li data-aos="fade-left" data-aos-delay={0}>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">Smart Automation</p>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">Data-Driven Insights</p>
                                    </Link>
                                </li>
                                <li data-aos="fade-left" data-aos-delay={200}>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">Advanced Fraud Detection</p>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">ImpRegulatory Compliance</p>
                                    </Link>
                                </li>
                                <li data-aos="fade-left" data-aos-delay={400}>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">Instant Decision-Making</p>
                                    </Link>
                                    <Link href="#" className="d-flex align-items-center mb-3 gap-2 bg-light-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9923 6.81262C2.90981 6.86699 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.699 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.699 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 fw-medium text-dark">Hyper-Personalization</p>
                                    </Link>
                                </li>
                            </ul>
                            <h5 className="mb-3 mt-4 text-anime-style-3">Unlock Financial Freedom In Just A Few Steps</h5>
                            <p className="wow img-custom-anim-top">Achieving financial success has never been easier. Our cutting-edge fintech solutions empower individuals and businesses with seamless, secure, and efficient financial best management. Whether you're looking to streamline payments, optimize investments.</p>
                            <div className="pt-5">
                                <div className="bg-light-2 p-4 rounded-3">
                                    <div className="position-relative pt-5 pb-3 overflow-hidden">
                                        <div className="progress position-relative" role="progressbar" aria-label="Basic example" aria-valuenow={98} aria-valuemin={0} aria-valuemax={100}>
                                            <div className="progress-bar rounded-pill bg-primary wow img-custom-anim-left" style={{ width: "98%" }} />
                                        </div>
                                        <span className="position-absolute top-0 start-0 mb-2 fs-18 fw-semibold">Discovery Assessment</span>
                                        <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">98%</span>
                                    </div>
                                    <div className="position-relative pt-5 pb-3 overflow-hidden">
                                        <div className="progress position-relative" role="progressbar" aria-label="Basic example" aria-valuenow={99} aria-valuemin={0} aria-valuemax={100}>
                                            <div className="progress-bar rounded-pill bg-primary wow img-custom-anim-left" style={{ width: "99%" }} />
                                        </div>
                                        <span className="position-absolute top-0 start-0 mb-2 fs-18 fw-semibold">Optimization Monitoring</span>
                                        <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">99%</span>
                                    </div>
                                    <div className="position-relative pt-5 overflow-hidden">
                                        <div className="progress position-relative" role="progressbar" aria-label="Basic example" aria-valuenow={99} aria-valuemin={0} aria-valuemax={100}>
                                            <div className="progress-bar rounded-pill bg-primary wow img-custom-anim-left" style={{ width: "99%" }} />
                                        </div>
                                        <span className="position-absolute top-0 start-0 mb-2 fs-18 fw-semibold">Result And Review</span>
                                        <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">99%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
