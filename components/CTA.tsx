import Link from "next/link";

function MiniCTA() {
  return (
    <section className="relative bg-background py-20 grid items-center w-full min-h-[55vh] ">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Texto */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#316380] leading-tight">
            a sua visão, <br className="hidden md:block" />A nossa tecnologia.
          </h2>
          <p className="text-lg text-gray-700 max-w-xl mx-auto md:mx-0">
            Criamos soluções IoT acessíveis que modernizam o campo, tornam as
            cidades mais inteligentes e melhoram o dia a dia das pessoas.
          </p>
        </div>

        {/* Botões */}
        <div className="flex flex-col sm:flex-row gap-6">
          <Link href="/contact/" className="hover:cursor-pointer">
            <button className="relative px-10 py-4 rounded-md font-semibold border border-[#316380] bg-[#316380] text-white overflow-hidden hover:shadow-xl hover:cursor-pointer shadow-[#193240]/40 transition group">
              <span className="relative z-10 transition-colors duration-500 ">
                Começar Agora
              </span>
              <span className="absolute inset-0 bg-[#193240] scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out" />
            </button>
          </Link>

          <Link href="/sabermais/">
            <button className="relative px-10 py-4 font-semibold hover:cursor-pointer text-[#316380] group capitalize">
              Ver mais
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#316380] to-[#66BBCD] group-hover:w-full transition-all duration-500" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MiniCTA;
