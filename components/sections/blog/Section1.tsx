import Link from "next/link";
const posts = [
    {
        delay: "0",
        img: "img-1.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "2025: brace for the 'big one' cyber attack",
    },
    {
        delay: "200",
        img: "img-2.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "How Artificial Intelligence is Transforming Finance",
    },
    {
        delay: "400",
        img: "img-3.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "Beyond Bitcoin: The Next  Thing Financial Security",
    },
    {
        delay: "0",
        img: "img-4.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "How It’s Changing the Financial Landscape",
    },
    {
        delay: "200",
        img: "img-5.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "The Rise of Real-Time Transactions in Fintech",
    },
    {
        delay: "400",
        img: "img-6.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "How Digital Wallets are Reshaping the Way We",
    },
    {
        delay: "0",
        img: "img-7.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "Traditional Banking: What’s the Future of Money?",
    },
    {
        delay: "200",
        img: "img-8.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "How Protect Your Business from Emerging Threats",
    },
    {
        delay: "400",
        img: "img-9.png",
        link: "/blog-details",
        linkAuthor: "#",
        category: "consultancy",
        date: "December 21, 2025",
        nameAuthor: "Admin",
        title: "AI-Powered Cyber Attacks - Are You Prepared?",
    },
];

export default function Section1() {
    return (
        <>
            {/*fintech-solution-blog-details section 1*/}
            <section className="fintech-solution-blog-details-section-1 pt-120 pb-5 overflow-hidden">
                <div className="container">
                    <div className="row g-lg-5 g-4">
                        {posts.map((post, index) => (
                            <div className="col-lg-4" key={index} data-aos="fade-up" data-aos-delay={post.delay}>
                                <div className="card-news position-relative rounded-4 overflow-hidden hover-up shadow-1 h-100">
                                    <Link href={post.link} className="card-news-img position-relative d-block">
                                        <img className="w-100" src={`/assets/imgs/pages/fintech-solution/page-home/home-section-7/${post.img}`} alt="AstraX" />
                                        <span className="text-uppercase fw-bold fs-8 text-white bg-primary rounded-pill px-2 py-1 position-absolute top-100 end-0 translate-middle-y me-5">{post.category}</span>
                                    </Link>
                                    <div className="card-news-body bg-white p-4 rounded-3 rounded-top-0">
                                        <div className="d-flex card-news-information mt-2 gap-4">
                                            <div className="d-flex align-items-center gap-1">
                                                <img src="/assets/imgs/template/icons/icon-1.svg" alt="AstraX" />
                                                <p className="mb-0">{post.date}</p>
                                            </div>
                                            <div className="d-flex align-items-center gap-1">
                                                <img src="/assets/imgs/template/icons/icon-2.svg" alt="AstraX" />
                                                <span className="opacity-50">By</span>
                                                <Link href={post.linkAuthor} className="mb-0">
                                                    {post.nameAuthor}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="card-news-title mt-2 mb-4">
                                            <Link href={post.link}>
                                                <h6>{post.title}</h6>
                                            </Link>
                                        </div>
                                        <Link href={post.link} className="text-dark opacity-50 fs-7 fw-semibold">
                                            Read More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
