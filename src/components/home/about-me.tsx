export const AboutMe = () => {
  return (
    <main id="acerca-de" className="w-full min-h-screen pt-header px-4 bg-gradient-to-br from-purple-950 to-blue-900 flex justify-center">
      <div className="w-full xl:w-[80vw] xl:flex xl:justify-around xl:items-center">
        <div className="w-full xl:w-[50%]">
          <h1 className="text-2xl self-center text-foreground my-6">Acerca de mi</h1>
          <section className="flex items-center flex-col lg:flex-row gap-4">
            <div className="w-[200px] border-gray-100 border-1 rounded-full overflow-hidden">
              <img src="/img/perfil-recortado.png" alt="profile-photo" />
            </div>
            <div>
              <p className="text-justify">Mi nombre es Marcos Antonio Ojeda Silva, nací en Puerto Montt el 13 de marzo de 1993.</p>
              <p>Soy ingeniero en informática de profesión y me dedico principalmente al desarrollo de software.</p>
              <p>Estoy casado y tengo 4 hermosos gatitos.</p>
            </div>
          </section>
          <br />
          <h1 className="text-2xl self-center text-foreground my-6">Pasatiempos</h1>
          <p>Disfruto pasar tiempo con mi familia; mi esposa y yo disfrutamos el tiempo de calidad juntos, sin dejar de lado
            nuestros gustos y pasatiempos individuales.</p>
          <p>Soy amante de los videojuegos, la música y la lectura.</p>
        </div>
        <div className="w-full lg:w-fit h-fit">
          <div className="w-[300px] mx-auto mt-4">
            <img src="/img/cuadrito.png" alt="profile-photo" />
          </div>
          <section className="flex justify-between h-[150px] my-2">
              <div className="w-[100px] h-[100px] border-pink-500/40 border-1 rounded-full overflow-hidden">
                <img src="/img/michi.png" alt="michito-1" />
              </div>
              <div className="w-[100px] h-[100px] self-end border-pink-500/40 border-1 rounded-full overflow-hidden">
                <img src="/img/panci.png" alt="michito-2" />
              </div>
              <div className="w-[100px] h-[100px] border-pink-500/40 border-1 rounded-full overflow-hidden">
                <img src="/img/anya.png" alt="michito-3" />
              </div>
              <div className="w-[100px] h-[100px] self-end border-pink-500/40 border-1 rounded-full overflow-hidden">
                <img src="/img/liu.png" alt="michito-4" />
              </div>
            </section>
        </div>
      </div>
    </main>
  )
}