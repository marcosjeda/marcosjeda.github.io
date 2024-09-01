import CarouselHome from "@/components/CarouselHome"
import { Header } from "@/templates/Header"

export const Home = () => {
    return <>
        <Header />
        <main className="main-content">
            <CarouselHome />
            <CarouselHome />
        </main>
    </>
}