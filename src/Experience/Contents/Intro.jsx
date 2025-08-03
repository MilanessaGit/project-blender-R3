import { useEffect, useRef } from "react";

const Intro = () => {
  const infoPanelRef = useRef();
  const infoModelRef = useRef();

  useEffect(() => {
    const checkPointerLock = () => {
      if (document.pointerLockElement) {
        infoModelRef.current.style.display = "none";
        infoPanelRef.current.style.height = "7rem";
        infoPanelRef.current.style.width = "6rem";
      }
    };
    document.addEventListener("pointerlockchange", checkPointerLock);
    return () => {
      document.removeEventListener("pointerlockchange", checkPointerLock);
    };
  }, []);

  return (
    <div
      ref={infoPanelRef}
      aria-hidden="true"
      className=" overflow-y-auto overflow-x-hidden fixed bottom-0 left-0 z-[200] justify-center flex items-center w-full h-full pb-28"
    >
      <div
        ref={infoModelRef}
        className="p-6 w-full max-w-lg bg-[#ffffff75] border-2 border-white rounded-lg"
      >
        <p className="text-base leading-relaxed text-[#3E3232]">
          🌟<span className="font-bold "> BIENVENIDO A R3FORESTA!</span> 🌟 
          <br />
          <br />
          ⚠️ Por favor recuerda presionar: {" "}
          <span className="p-1 bg-[#ffffff44] border-2 border-white rounded-lg">Esc</span> tecla
          antes de hacer click en cualquier para escapar del pointerLock.
          <br />
          ⚠️ If discord invite link in "INFORMATION" section expires, you can find me with my
          username - "novarista_13".
          <br />
          <br />
          🖱️ Sientete libre de explorar y divertirte por las areas verdes que R3foresta ofrece 🎨
            La retroalimentacion  y criterios son siempre bienvenidas.
          <br />
          💬 Gracias por tu visita esperamos sea de su agrado y motivacion sobre este proyecto de huellas de carbono.
          <br />
          <br />
          <span className="text-center block">
            🌟Click "?" en el boton de la esquina de ababajo a la izquierda para reabrir!🌟
          </span>
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          infoModelRef.current.style.display = "block";
          infoPanelRef.current.style.height = "100%";
          infoPanelRef.current.style.width = "100%";
        }}
        className="p-1 bg-[#ffffff44] absolute bottom-[20px] left-[30px] border-2 border-white rounded-full"
      >
        <img className="w-8 h-8" src="./question.svg" />
      </button>
    </div>
  );
};

export default Intro;
