
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col p-4 gap-5">
      <header>
        <div className="container mx-auto">
          <h1 className="text-3xl text-center font-bold">Guia de Estudos Front-End</h1>
          <p></p>
        </div>
      </header>

      <section>
        <div className="container mx-auto flex flex-col gap-3">
          <h2 className="text-2xl">Semana 1 - 4: Fundamentos e Front end</h2>
          <div>
            <ul className="list-inside flex flex-col gap-2">
              <li className="flex gap-2 items-center">
                <a href="htmlandcss" className="bg-[#fff] text-black font-bold p-2 rounded-md">Estudar</a>
                <b>HTML e CSS avançado:</b>Flexbox, Grid, responsividade, boas práticas de acessibilidade.
              </li>
              <li><b>JavaScript moderno:</b> funções assíncronas, promises, fetch, array methods (map, filter, reduce).</li>
              <li><b>React:</b>Hooks principais (useState, useEffect, useContext, useRef, useReducer), Componentização, props, lifting state up.</li>
              <li><b>TypeScript</b></li>
            </ul>
          </div>

        </div>

      </section>

      <section>
        <div className="container mx-auto flex flex-col gap-3">
          <h2 className="text-2xl">Semana 5 - 8: Next.js e integrações</h2>
          <div>
            <ul className="list-inside">
              <li><b>Next.js:</b>roteamento, SSR, SSG, API routes.</li>
              <li><b>JavaScript moderno:</b> funções assíncronas, promises, fetch, array methods (map, filter, reduce).</li>
              <li><b>React:</b>Hooks principais (useState, useEffect, useContext, useRef, useReducer), Componentização, props, lifting state up.</li>
              <li><b>TypeScript</b></li>
            </ul>
          </div>

        </div>

      </section>



    </div>
  );
}
