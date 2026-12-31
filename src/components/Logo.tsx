export default function Logo({ white = false }: { white?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <span className={`lockup${white ? " white" : ""}`}><img src={white ? "/iitkgp-logo-white.png" : "/iitkgp-logo.png"} alt="" width={250} height={280} /><span className="lockup-text"><strong>Department of Physics</strong><span>Indian Institute of Technology Kharagpur</span></span></span>;
}
