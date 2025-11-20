import Link from "next/link";

export default function Section2() {
    return (
        <>
            <div className="position-relative">
                <div className="container wow img-custom-anim-left">
                    <div className="row">
                        <div className="col-12">
                            <div className="position-relative bg-primary rounded-3 overflow-hidden">
                                <div className="d-flex flex-column flex-lg-row align-items-center p-6 position-relative z-1">
                                    <h5 className="text-white position-relative z-4 text-lg-start text-center">
                                        Take action now to ensure compliance and <br />
                                        grow your business stress-free.
                                    </h5>
                                    <Link href="/contact" className="btn btn-white mt-4 ms-lg-auto hover-up">
                                        <span className="text-dark">book a call</span>
                                        <img src="assets/imgs/pages/fintech-solution/icons/arrow-right.svg" alt="AstraX" />
                                    </Link>
                                </div>
                                <div className="position-absolute top-50 start-50 translate-middle z-0 opacity-10">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={403} height={460} viewBox="0 0 403 460" fill="none">
                                        <path d="M38.3353 366.902V137.235L201.233 44.1543L364.171 137.235V322.748L201.233 415.846L115 366.563V181.723L201.233 132.446L287.5 181.723V278.254L201.233 327.537L191.671 322.075V226.222L239.867 198.668L201.233 176.6L153.335 203.987V344.31L201.233 371.692L325.835 300.489V159.488L201.233 88.3085L76.6705 159.488V388.798L201.233 460L402.5 345V115L201.233 0L0 115V345L38.3353 366.902Z" fill="#292929" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
