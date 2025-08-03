import Text from "./TypeText";

const About1Content = () => {
  return (
    <div className="w-full h-full rounded-[50px] text-white bg-[#3E3232] py-20 px-5 flex flex-row">
      <div className="flex flex-col gap-y-5 text-[40px] justify-center basis-2/3 ps-12">
        <p>
          Hola <span className="wave">👋🏻</span>
        </p>
        <div>
          R3foresta <span className="hover-highlight text-[#f6cfcf]">en la Buildathon</span>
        </div>
        <Text />
        <a
          className="hover-highlight w-[195px] h-[47px] mt-5 text-[25px] text-center rounded-xl border-2 border-[#f6cfcf]"
          href="/maythithtun.pdf"
          download="MayThitHtun.pdf"
          onClick={(e) => e.stopPropagation()}
        >
          Download CV
        </a>
      </div>
      <img className="hero-gif basis-96 w-96 h-96" src={"./avalanche.jpg"} alt="hero" />
    </div>
  );
};

const About2Content = () => {
  return (
    <div className="w-full h-full rounded-[50px] text-white bg-[#3E3232] p-12 ">
      <p className="hover-highlight text-[28px] border-2 border-[#f6cfcf] rounded-2xl p-7 w-fit h-fit">
        Avalanche es la plataforma de contratos inteligentes más rápida en la industria de la cadena de bloques, medido por tiempo de finalización, y tiene la más validadores asegurando su actividad que cualquier otro protocolo de prueba de participación PoS
        <br /> <br /> Vamos a trabajar juntos por un mejor medio ambiente!
      </p>
    </div>
  );
};

export { About1Content, About2Content };
