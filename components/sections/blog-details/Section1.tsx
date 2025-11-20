import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*fintech-solution-blog-details section 1*/}
            <section className="fintech-solution-blog-details-section-1 py-120 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 pe-lg-5 mb-lg-lg-0 mb-8">
                            <div className="block-search p-4 bg-light-2 rounded-4 mb-4">
                                <h6 className="text-anime-style-3">Search</h6>
                                <form className="input-group mt-3" data-aos="zoom-in" data-aos-delay={0}>
                                    <input type="text" className="form-control border-0" placeholder="Enter Your Keywords" aria-label="Enter Your Keywords" aria-describedby="button-addon2" />
                                    <button aria-label="search" type="submit" className="bg-primary rounded-3 p-3 border-0 rounded-end-2" id="button-addon2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                            <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" fill="white" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                            <div className="box-blog rounded-3 p-4 bg-light-2 overflow-hidden">
                                <h6 className="mb-3 pb-3 border-bottom text-anime-style-3">Our Services</h6>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={0}>
                                    <span className="fw-medium">Risk Management Solution</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={200}>
                                    <span className="fw-medium">AI-Powered Financial</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={400}>
                                    <span className="fw-medium">Lending Credit Solution</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={600}>
                                    <span className="fw-medium">Cryptocurrency Solutions</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={800}>
                                    <span className="fw-medium">Wealth Management</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                            </div>
                            <div className="sidebar__widget p-4 rounded-3 mt-5 bg-light-2">
                                <h6 className="sidebar__widget-title mb-4 text-anime-style-2">Popular tags</h6>
                                <div className="sidebar__tag-list" data-aos="zoom-in">
                                    <ul className="list-wrap d-flex flex-wrap gap-3">
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #BusinessConsulting
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #SalesStrategy
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #DigitalTransformation
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #Analysis
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #RiskManagement
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #ClientSuccess
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #SuccessConsult
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#" className="py-2 px-2 rounded-3 bg-white blog-item fs-6 fw-regular">
                                                #GrowthStrategy
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="sidebar__widget p-4 rounded-3 mt-5 bg-light-2">
                                <h6 className="sidebar__widget-title mb-4 text-anime-style-2">Featured Authors</h6>
                                <div className="sidebar__tag-list" data-aos="zoom-in">
                                    <ul className="list-wrap d-flex flex-wrap gap-3 justify-content-around">
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-1.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-2.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-3.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-4.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-5.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-6.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-7.png" alt="AstraX" />
                                        </li>
                                        <li>
                                            <img src="assets/imgs/pages/fintech-solution/page-child/avatar-8.png" alt="AstraX" />
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="mt-4 px-5 py-6 bg-light-2 rounded-4">
                                <h6 className="mb-5 text-anime-style-3">Follow Us</h6>
                                <div className="socials rounded-pill d-inline-flex d-flex align-items-center justify-content-center">
                                    <ul className="list-unstyled d-flex mb-0">
                                        <li>
                                            <Link href="#">
                                                <span className="icon">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                                        <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                                                    </svg>
                                                </span>
                                            </Link>
                                        </li>
                                        <li className="ms-2">
                                            <Link href="#">
                                                <span className="icon">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                        <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                    </svg>
                                                </span>
                                            </Link>
                                        </li>
                                        <li className="ms-2">
                                            <Link href="#">
                                                <span className="icon">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                        <path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z" />
                                                    </svg>
                                                </span>
                                            </Link>
                                        </li>
                                        <li className="ms-2">
                                            <Link href="#">
                                                <span className="icon">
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
                        <div className="col-lg-8 ps-lg-5 ms-lg-auto">
                            <img className="rounded-4 mb-5" data-aos="zoom-in" src="assets/imgs/pages/fintech-solution/page-child/img-3.png" alt="AstraX" />
                            <div className="d-flex flex-wrap card-news-information mt-2 gap-4">
                                <span className="py-2 px-2 rounded-3 bg-primary blog-item fs-6 fw-regular text-white">#RiskManagement</span>
                                <div className="d-flex align-items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={20} viewBox="0 0 18 20" fill="none">
                                        <path
                                            d="M5.1057 0C5.27279 0 5.43303 0.0737498 5.55118 0.205025C5.66933 0.336301 5.7357 0.514348 5.7357 0.7V2.009H12.501V0.709C12.501 0.523348 12.5674 0.345301 12.6855 0.214025C12.8037 0.0827498 12.9639 0.009 13.131 0.009C13.2981 0.009 13.4583 0.0827498 13.5765 0.214025C13.6946 0.345301 13.761 0.523348 13.761 0.709V2.009H16.2C16.6772 2.009 17.1349 2.21958 17.4725 2.59443C17.81 2.96929 17.9998 3.47774 18 4.008V18.001C17.9998 18.5313 17.81 19.0397 17.4725 19.4146C17.1349 19.7894 16.6772 20 16.2 20H1.8C1.32277 20 0.865065 19.7894 0.527526 19.4146C0.189986 19.0397 0.000238617 18.5313 0 18.001L0 4.008C0.000238617 3.47774 0.189986 2.96929 0.527526 2.59443C0.865065 2.21958 1.32277 2.009 1.8 2.009H4.4757V0.699C4.47594 0.513522 4.54242 0.335731 4.66054 0.204672C4.77866 0.0736123 4.93877 -1.89263e-07 5.1057 0ZM1.26 7.742V18.001C1.26 18.0798 1.27397 18.1578 1.30111 18.2306C1.32824 18.3034 1.36802 18.3695 1.41816 18.4253C1.46831 18.481 1.52784 18.5252 1.59335 18.5553C1.65887 18.5855 1.72909 18.601 1.8 18.601H16.2C16.2709 18.601 16.3411 18.5855 16.4066 18.5553C16.4722 18.5252 16.5317 18.481 16.5818 18.4253C16.632 18.3695 16.6718 18.3034 16.6989 18.2306C16.726 18.1578 16.74 18.0798 16.74 18.001V7.756L1.26 7.742ZM6.0003 14.619V16.285H4.5V14.619H6.0003ZM9.7497 14.619V16.285H8.2503V14.619H9.7497ZM13.5 14.619V16.285H11.9997V14.619H13.5ZM6.0003 10.642V12.308H4.5V10.642H6.0003ZM9.7497 10.642V12.308H8.2503V10.642H9.7497ZM13.5 10.642V12.308H11.9997V10.642H13.5ZM4.4757 3.408H1.8C1.72909 3.408 1.65887 3.42352 1.59335 3.45367C1.52784 3.48382 1.46831 3.52802 1.41816 3.58374C1.36802 3.63945 1.32824 3.70559 1.30111 3.77839C1.27397 3.85119 1.26 3.92921 1.26 4.008V6.343L16.74 6.357V4.008C16.74 3.92921 16.726 3.85119 16.6989 3.77839C16.6718 3.70559 16.632 3.63945 16.5818 3.58374C16.5317 3.52802 16.4722 3.48382 16.4066 3.45367C16.3411 3.42352 16.2709 3.408 16.2 3.408H13.761V4.337C13.761 4.52265 13.6946 4.7007 13.5765 4.83197C13.4583 4.96325 13.2981 5.037 13.131 5.037C12.9639 5.037 12.8037 4.96325 12.6855 4.83197C12.5674 4.7007 12.501 4.52265 12.501 4.337V3.408H5.7357V4.328C5.7357 4.51365 5.66933 4.6917 5.55118 4.82297C5.43303 4.95425 5.27279 5.028 5.1057 5.028C4.93861 5.028 4.77837 4.95425 4.66022 4.82297C4.54207 4.6917 4.4757 4.51365 4.4757 4.328V3.408Z"
                                            fill="#292929"
                                        />
                                    </svg>
                                    <p className="mb-0 text-dark">4 August 2025</p>
                                </div>
                                <div className="d-flex align-items-center gap-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                        <path d="M11.1914 8.22266C10.7402 8.22266 10.3906 8.57227 10.3906 9.00391C10.3906 9.43555 10.7402 9.78516 11.1914 9.78516C11.6035 9.78516 11.9531 9.43555 11.9531 9.00391C11.9531 8.57227 11.6035 8.22266 11.1914 8.22266ZM5.72266 8.22266C5.27148 8.22266 4.92188 8.57227 4.92188 9.00391C4.92188 9.43555 5.27148 9.78516 5.72266 9.78516C6.13477 9.78516 6.48438 9.43555 6.48438 9.00391C6.48438 8.57227 6.13477 8.22266 5.72266 8.22266Z" fill="#292929" />
                                        <path
                                            d="M17.4607 6.73915C16.5212 5.45009 15.2087 4.58876 13.7693 4.20009V4.20205C13.4353 3.83095 13.0583 3.48915 12.6365 3.18447C9.43919 0.860249 4.95091 1.56923 2.61693 4.7665C0.736067 7.36415 0.816146 10.8583 2.73411 13.3407L2.74974 15.9306C2.74974 15.9931 2.7595 16.0556 2.77904 16.1142C2.88255 16.4442 3.23411 16.6259 3.56224 16.5224L6.03489 15.7431C6.68919 15.9755 7.36497 16.1083 8.03685 16.1454L8.02708 16.1532C9.76732 17.4208 12.0486 17.8017 14.1404 17.1102L16.6228 17.9188C16.6853 17.9384 16.7497 17.9501 16.8161 17.9501C17.1618 17.9501 17.4411 17.6708 17.4411 17.3251V14.7079C19.1618 12.372 19.2068 9.14345 17.4607 6.73915ZM6.30833 14.3563L6.07396 14.2587L4.14036 14.8642L4.12083 12.8329L3.96458 12.6571C2.31224 10.6415 2.20286 7.7372 3.74974 5.60634C5.63255 3.02431 9.24193 2.454 11.8161 4.31728C14.3982 6.19423 14.9704 9.79775 13.1052 12.3642C11.5408 14.5106 8.73997 15.3036 6.30833 14.3563ZM16.1716 14.0243L16.0154 14.2196L16.0349 16.2509L14.1208 15.6063L13.8865 15.704C12.7927 16.1102 11.6267 16.1435 10.5466 15.8407L10.5427 15.8388C11.9861 15.3954 13.2947 14.497 14.238 13.204C15.7302 11.1474 15.9724 8.56337 15.1052 6.36025L15.1169 6.36806C15.5661 6.69033 15.9783 7.09267 16.3279 7.579C17.7458 9.52431 17.6658 12.1727 16.1716 14.0243Z"
                                            fill="#292929"
                                        />
                                        <path d="M8.45703 8.22266C8.00586 8.22266 7.65625 8.57227 7.65625 9.00391C7.65625 9.43555 8.00586 9.78516 8.45703 9.78516C8.86914 9.78516 9.21875 9.43555 9.21875 9.00391C9.21875 8.57227 8.86914 8.22266 8.45703 8.22266Z" fill="#292929" />
                                    </svg>
                                    <img src="assets/imgs/template/icons/icon-2.svg" alt="AstraX" />
                                    <Link href="@@link-author" className="mb-0">
                                        2 Comments
                                    </Link>
                                </div>
                            </div>
                            <h2 className="mb-3 mt-4 text-anime-style-3">
                                Beyond Bitcoin: The Next <br />
                                Thing Financial Security
                            </h2>
                            <p className="wow img-custom-anim-top">As digital transformation accelerates, 2025 is shaping pivotal year for cybersecurity. An With the cybercriminals leveraging AI-driven attacks, ransomware, and deepfake fraud, businesses and individuals must brace for an unprecedented wave of the cyber threats.</p>
                            <p className="wow img-custom-anim-top">To combat this, organizations must adopt an proactive security strategies, including AI-powered threat detection, zero-trust architecture, and real-time risk mitigation. Cyber resilience is no longer optional—it’s a necessity. The question isn’t if of big one happen.</p>
                            <h5 className="mb-3 mt-5 text-anime-style-3">2025: The Year of Unprecedented Cyber Attacks</h5>
                            <p className="wow img-custom-anim-top mb-5">As we move deeper into the digital age, 2025 is set to be the year where ancyber threats reach new heights. With advanced AI, machine learning, and automation at the disposal of cybercriminals, we’re seeing dramatic in the sophistication of attacks Ransomware.</p>
                            <div className="d-flex flex-wrap justify-content-between gap-4">
                                <img className="rounded-4" src="assets/imgs/pages/fintech-solution/page-child/img-4.png" alt="AstraX" />
                                <img className="rounded-4 d-none d-lg-block" src="assets/imgs/pages/fintech-solution/page-child/img-5.png" alt="AstraX" />
                            </div>
                            <h5 className="mb-3 mt-6 text-anime-style-3">Unlock Financial Freedom In Just A Few Steps</h5>
                            <p className="wow img-custom-anim-top">Achieving financial success has never been easier. Our cutting-edge fintech solutions empower individuals and businesses with seamless, secure, and efficient financial best management. Whether you're looking to streamline payments, optimize investments.</p>
                            <ul className="list-unstyled d-flex flex-wrap gap-4 mt-5">
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={200}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">96%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9624 36.6236C69.5765 44.9388 66.2364 52.8653 60.5139 58.9591C54.42 65.4485 46.0822 69.372 37.1977 69.9309C28.3131 70.4899 19.5494 67.6424 12.6902 61.968C5.83094 56.2935 1.39172 48.2186 0.275985 39.3867C-0.839749 30.5547 1.45186 21.6295 6.68441 14.4275C11.917 7.22553 19.6972 2.28804 28.4417 0.619946C37.1861 -1.04815 46.2376 0.678517 53.7539 5.44852C60.8122 9.92781 66.0185 16.7746 68.4602 24.7326C68.7233 25.5901 68.1961 26.4767 67.3273 26.6998C66.4586 26.9228 65.5775 26.3977 65.3103 25.5415C63.0769 18.3834 58.374 12.2276 52.0135 8.19105C45.1947 3.86373 36.9832 2.29731 29.0503 3.81059C21.1174 5.32388 14.0592 9.80314 9.31224 16.3367C4.5653 22.8704 2.48636 30.9673 3.49855 38.9796C4.51074 46.9919 8.53798 54.3174 14.7606 59.4652C20.9833 64.613 28.9337 67.1963 36.9937 66.6892C45.0538 66.1821 52.6177 62.6227 58.1461 56.7356C63.303 51.2441 66.3272 44.1121 66.7103 36.6235C66.7562 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#794AFF"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">Seamless Integration</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={400}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">92%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9623 36.6236C69.5939 44.5631 66.5314 52.1598 61.2539 58.1459C55.6176 64.539 47.8423 68.6558 39.3867 69.724C30.931 70.7922 22.3762 68.7384 15.3271 63.9478C8.278 59.1573 3.21914 51.9592 1.09959 43.7041C-1.01996 35.4491 -0.0545199 26.7042 3.81477 19.1103C7.68406 11.5164 14.1913 5.59529 22.1156 2.45782C30.04 -0.679646 38.8368 -0.817838 46.8558 2.06917C54.3644 4.77242 60.7078 9.95404 64.8556 16.734C65.3237 17.4991 65.0335 18.4889 64.2475 18.921C63.4615 19.3531 62.4775 19.0636 62.0058 18.3007C58.2416 12.213 52.5198 7.56059 45.7555 5.12532C38.4808 2.50624 30.5003 2.63161 23.3114 5.4779C16.1225 8.3242 10.2191 13.6958 6.70892 20.585C3.19872 27.4741 2.32288 35.4074 4.24572 42.8964C6.16856 50.3853 10.7579 56.9154 17.1528 61.2613C23.5477 65.6073 31.3086 67.4705 38.9796 66.5014C46.6505 65.5324 53.7042 61.7976 58.8174 55.9979C63.5717 50.6051 66.3445 43.7717 66.7103 36.6235C66.7561 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#794AFF"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">Risk Detection</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={600}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">92%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9623 36.6236C69.5939 44.5631 66.5314 52.1598 61.2539 58.1459C55.6176 64.539 47.8423 68.6558 39.3867 69.724C30.931 70.7922 22.3762 68.7384 15.3271 63.9478C8.278 59.1573 3.21914 51.9592 1.09959 43.7041C-1.01996 35.4491 -0.0545199 26.7042 3.81477 19.1103C7.68406 11.5164 14.1913 5.59529 22.1156 2.45782C30.04 -0.679646 38.8368 -0.817838 46.8558 2.06917C54.3644 4.77242 60.7078 9.95404 64.8556 16.734C65.3237 17.4991 65.0335 18.4889 64.2475 18.921C63.4615 19.3531 62.4775 19.0636 62.0058 18.3007C58.2416 12.213 52.5198 7.56059 45.7555 5.12532C38.4808 2.50624 30.5003 2.63161 23.3114 5.4779C16.1225 8.3242 10.2191 13.6958 6.70892 20.585C3.19872 27.4741 2.32288 35.4074 4.24572 42.8964C6.16856 50.3853 10.7579 56.9154 17.1528 61.2613C23.5477 65.6073 31.3086 67.4705 38.9796 66.5014C46.6505 65.5324 53.7042 61.7976 58.8174 55.9979C63.5717 50.6051 66.3445 43.7717 66.7103 36.6235C66.7561 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#794AFF"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">Faster Payment</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="d-flex flex-wrap gap-3 justify-content-between mt-5 border-top pt-5">
                                <div className="d-flex flex-wrap card-news-information gap-4">
                                    <span className="py-2 px-2 rounded-3 bg-primary blog-item fs-6 fw-regular text-white">#RiskManagement</span>
                                    <div className="d-flex align-items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={18} height={20} viewBox="0 0 18 20" fill="none">
                                            <path
                                                d="M5.1057 0C5.27279 0 5.43303 0.0737498 5.55118 0.205025C5.66933 0.336301 5.7357 0.514348 5.7357 0.7V2.009H12.501V0.709C12.501 0.523348 12.5674 0.345301 12.6855 0.214025C12.8037 0.0827498 12.9639 0.009 13.131 0.009C13.2981 0.009 13.4583 0.0827498 13.5765 0.214025C13.6946 0.345301 13.761 0.523348 13.761 0.709V2.009H16.2C16.6772 2.009 17.1349 2.21958 17.4725 2.59443C17.81 2.96929 17.9998 3.47774 18 4.008V18.001C17.9998 18.5313 17.81 19.0397 17.4725 19.4146C17.1349 19.7894 16.6772 20 16.2 20H1.8C1.32277 20 0.865065 19.7894 0.527526 19.4146C0.189986 19.0397 0.000238617 18.5313 0 18.001L0 4.008C0.000238617 3.47774 0.189986 2.96929 0.527526 2.59443C0.865065 2.21958 1.32277 2.009 1.8 2.009H4.4757V0.699C4.47594 0.513522 4.54242 0.335731 4.66054 0.204672C4.77866 0.0736123 4.93877 -1.89263e-07 5.1057 0ZM1.26 7.742V18.001C1.26 18.0798 1.27397 18.1578 1.30111 18.2306C1.32824 18.3034 1.36802 18.3695 1.41816 18.4253C1.46831 18.481 1.52784 18.5252 1.59335 18.5553C1.65887 18.5855 1.72909 18.601 1.8 18.601H16.2C16.2709 18.601 16.3411 18.5855 16.4066 18.5553C16.4722 18.5252 16.5317 18.481 16.5818 18.4253C16.632 18.3695 16.6718 18.3034 16.6989 18.2306C16.726 18.1578 16.74 18.0798 16.74 18.001V7.756L1.26 7.742ZM6.0003 14.619V16.285H4.5V14.619H6.0003ZM9.7497 14.619V16.285H8.2503V14.619H9.7497ZM13.5 14.619V16.285H11.9997V14.619H13.5ZM6.0003 10.642V12.308H4.5V10.642H6.0003ZM9.7497 10.642V12.308H8.2503V10.642H9.7497ZM13.5 10.642V12.308H11.9997V10.642H13.5ZM4.4757 3.408H1.8C1.72909 3.408 1.65887 3.42352 1.59335 3.45367C1.52784 3.48382 1.46831 3.52802 1.41816 3.58374C1.36802 3.63945 1.32824 3.70559 1.30111 3.77839C1.27397 3.85119 1.26 3.92921 1.26 4.008V6.343L16.74 6.357V4.008C16.74 3.92921 16.726 3.85119 16.6989 3.77839C16.6718 3.70559 16.632 3.63945 16.5818 3.58374C16.5317 3.52802 16.4722 3.48382 16.4066 3.45367C16.3411 3.42352 16.2709 3.408 16.2 3.408H13.761V4.337C13.761 4.52265 13.6946 4.7007 13.5765 4.83197C13.4583 4.96325 13.2981 5.037 13.131 5.037C12.9639 5.037 12.8037 4.96325 12.6855 4.83197C12.5674 4.7007 12.501 4.52265 12.501 4.337V3.408H5.7357V4.328C5.7357 4.51365 5.66933 4.6917 5.55118 4.82297C5.43303 4.95425 5.27279 5.028 5.1057 5.028C4.93861 5.028 4.77837 4.95425 4.66022 4.82297C4.54207 4.6917 4.4757 4.51365 4.4757 4.328V3.408Z"
                                                fill="#292929"
                                            />
                                        </svg>
                                        <p className="mb-0 text-dark">4 August 2025</p>
                                    </div>
                                    <div className="d-flex align-items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                            <path d="M11.1914 8.22266C10.7402 8.22266 10.3906 8.57227 10.3906 9.00391C10.3906 9.43555 10.7402 9.78516 11.1914 9.78516C11.6035 9.78516 11.9531 9.43555 11.9531 9.00391C11.9531 8.57227 11.6035 8.22266 11.1914 8.22266ZM5.72266 8.22266C5.27148 8.22266 4.92188 8.57227 4.92188 9.00391C4.92188 9.43555 5.27148 9.78516 5.72266 9.78516C6.13477 9.78516 6.48438 9.43555 6.48438 9.00391C6.48438 8.57227 6.13477 8.22266 5.72266 8.22266Z" fill="#292929" />
                                            <path
                                                d="M17.4607 6.73915C16.5212 5.45009 15.2087 4.58876 13.7693 4.20009V4.20205C13.4353 3.83095 13.0583 3.48915 12.6365 3.18447C9.43919 0.860249 4.95091 1.56923 2.61693 4.7665C0.736067 7.36415 0.816146 10.8583 2.73411 13.3407L2.74974 15.9306C2.74974 15.9931 2.7595 16.0556 2.77904 16.1142C2.88255 16.4442 3.23411 16.6259 3.56224 16.5224L6.03489 15.7431C6.68919 15.9755 7.36497 16.1083 8.03685 16.1454L8.02708 16.1532C9.76732 17.4208 12.0486 17.8017 14.1404 17.1102L16.6228 17.9188C16.6853 17.9384 16.7497 17.9501 16.8161 17.9501C17.1618 17.9501 17.4411 17.6708 17.4411 17.3251V14.7079C19.1618 12.372 19.2068 9.14345 17.4607 6.73915ZM6.30833 14.3563L6.07396 14.2587L4.14036 14.8642L4.12083 12.8329L3.96458 12.6571C2.31224 10.6415 2.20286 7.7372 3.74974 5.60634C5.63255 3.02431 9.24193 2.454 11.8161 4.31728C14.3982 6.19423 14.9704 9.79775 13.1052 12.3642C11.5408 14.5106 8.73997 15.3036 6.30833 14.3563ZM16.1716 14.0243L16.0154 14.2196L16.0349 16.2509L14.1208 15.6063L13.8865 15.704C12.7927 16.1102 11.6267 16.1435 10.5466 15.8407L10.5427 15.8388C11.9861 15.3954 13.2947 14.497 14.238 13.204C15.7302 11.1474 15.9724 8.56337 15.1052 6.36025L15.1169 6.36806C15.5661 6.69033 15.9783 7.09267 16.3279 7.579C17.7458 9.52431 17.6658 12.1727 16.1716 14.0243Z"
                                                fill="#292929"
                                            />
                                            <path d="M8.45703 8.22266C8.00586 8.22266 7.65625 8.57227 7.65625 9.00391C7.65625 9.43555 8.00586 9.78516 8.45703 9.78516C8.86914 9.78516 9.21875 9.43555 9.21875 9.00391C9.21875 8.57227 8.86914 8.22266 8.45703 8.22266Z" fill="#292929" />
                                        </svg>
                                        <img src="assets/imgs/template/icons/icon-2.svg" alt="AstraX" />
                                        <Link href="@@link-author" className="mb-0">
                                            2 Comments
                                        </Link>
                                    </div>
                                </div>
                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                    <h6 className="text-anime-style-3 fs-20 mb-0">Share:</h6>
                                    <div className="socials rounded-pill d-inline-flex d-flex align-items-center justify-content-center">
                                        <ul className="list-unstyled d-flex mb-0">
                                            <li>
                                                <Link href="#">
                                                    <span className="icon bg-light-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                                            <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon bg-light-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon bg-light-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                            <path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon bg-light-2">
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
                            <h5 className="mt-7 pb-4 wow img-custom-anim-left">Comments (2)</h5>
                            <div className="bg-light-2 p-4 mb-5 rounded-4 wow img-custom-anim-top">
                                <div className="d-flex flex-wrap align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                        <div className="pe-4">
                                            <div className="icon-$70">
                                                <Link href="#">
                                                    <img className="rounded-circle" src="assets/imgs/pages/fintech-solution/page-child/avatar-9.png" alt="AstraX" />
                                                </Link>
                                            </div>
                                        </div>
                                        <div>
                                            <Link href="#">
                                                <h6 className="mb$-0">Matthew Larson</h6>
                                            </Link>
                                            <p className="fs-7 mb$-0">June 9, 2025</p>
                                        </div>
                                    </div>
                                    <Link href="#" className="d-flex align-items-center d-inline-flex gap-2">
                                        <i className="fa-solid fa-reply" />
                                        <span className="fs-18 fw-semibold"> Reply </span>
                                    </Link>
                                </div>
                                <p className="mt-3">We value your thoughts and feedback! The Comments section is a place where we can all connect, share ideas, and discuss how we can make a greater impact. Whether you have a question, a personal story to share, or simply want.</p>
                            </div>
                            <div className="bg-light-2 p-4 mb-5 rounded-4 wow img-custom-anim-top ms-5">
                                <div className="d-flex flex-wrap align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                        <div className="pe-4">
                                            <div className="icon-$70">
                                                <Link href="#">
                                                    <img className="rounded-circle" src="assets/imgs/pages/fintech-solution/page-child/avatar-10.png" alt="AstraX" />
                                                </Link>
                                            </div>
                                        </div>
                                        <div>
                                            <Link href="#">
                                                <h6 className="mb$-0">Sergio Daugherty</h6>
                                            </Link>
                                            <p className="fs-7 mb$-0">June 9, 2025</p>
                                        </div>
                                    </div>
                                    <Link href="#" className="d-flex align-items-center d-inline-flex gap-2">
                                        <i className="fa-solid fa-reply" />
                                        <span className="fs-18 fw-semibold"> Reply </span>
                                    </Link>
                                </div>
                                <p className="mt-3">We value your thoughts and feedback! The Comments section is a place where we can all connect, share ideas, and discuss how we can make a greater impact. Whether you have a question, a personal story to share, or simply want.</p>
                            </div>
                            <div className="card-contact-2 bg-light-2 rounded-4 p-lg-5 p-4 mt-6 border-top border-white border-opacity-10 wow img-custom-anim-left">
                                <h6 className=" text-anime-style-2">Leave A Reply</h6>
                                <p className=" wow img-custom-anim-top text-opacity-50 mb-4">Provide clear contact information, including phone number, email, and address.</p>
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
                                    <textarea className="form-control p-3 rounded-4 border-0" placeholder="Your Message" aria-label="Message" defaultValue={""} />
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
                </div>
            </section>
        </>
    );
}
