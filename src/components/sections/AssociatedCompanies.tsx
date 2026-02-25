const companies = [
  "/Associated_companies/abhi-logo-new.png",
  "/Associated_companies/BAGIC_logo_R1.png",
  "/Associated_companies/Care_health_insurance_logo.png",
  "/Associated_companies/digit.png",
  "/Associated_companies/gcli_72d4c4bf4a_32af24d118.png",
  "/Associated_companies/HDFCLife25Yearslogo-min.png",
  "/Associated_companies/icici_pru_life_hfj1b1.png",
  "/Associated_companies/ICICI-Lombard-General-Insurance.png",
  "/Associated_companies/logo_hdfc.png",
];

const AssociatedCompanies = () => {
  return (
    <section className="py-12 bg-secondary overflow-hidden">
      <div className="container mx-auto max-w-6xl mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-primary text-center">
          Our Associated Companies
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...companies, ...companies].map((logo, i) => (
            <div
              key={i}
              className="mx-8 flex items-center justify-center min-w-[200px]"
            >
              <img
                src={logo}
                alt="Company Logo"
                className="h-16 w-auto object-contain transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AssociatedCompanies;
