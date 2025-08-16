import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { GitHubLogoIcon } from "@radix-ui/react-icons";

import computerBro from "../assets/computerBro.svg";
import computerAmico from "../assets/computerAmico.svg";

function App() {
  return (
    <main className="h-screen w-full flex items-center justify-center">
      <div className="bg-primary-foreground w-full items-center justify-center h-full flex p-16">
        <Carousel className="w-full">
          <CarouselContent>
            <CarouselItem>
              <div className="flex aspect-square bg-background rounded p-8">
                <img src={computerBro} alt="Desktop" />
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="flex aspect-square bg-background rounded p-8">
                <img src={computerAmico} alt="Desktop2" />
              </div>
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <section className="flex items-center justify-center bg-background h-full w-full p-16">
        <Card className="w-full max-w-md p-4">
          <CardHeader className="">
            <CardTitle className="text-2xl font-bold tracking-tighter">
              Entre com sua conta
            </CardTitle>
            <CardDescription>
              Utilize seu email e senha ou github para entrar
            </CardDescription>
          </CardHeader>
          <CardContent className="w-full mt-2">
            <div className="mb-4">
              <Label htmlFor="email">Email</Label>
              <Input
                className="mt-1"
                id="email"
                placeholder="exemplo@email.com"
                type="email"
              />
            </div>

            <div>
              <Label htmlFor="senha">Senha</Label>
              <Input
                className="mt-1"
                id="senha"
                placeholder="Sua senha secreta"
                type="password"
              />
            </div>
            <Button className="w-full mt-4">Entrar</Button>
            <div className="flex items-center text-center justify-center mt-2">
              <Separator>
                <span className="text-xs text-muted-foreground ">OU</span>
              </Separator>
            </div>
            <Button variant={"outline"} className="w-full mt-4">
              <GitHubLogoIcon className="mr-2" />
              Entrar com Github
            </Button>
          </CardContent>
          <CardFooter>
            <p className="text-muted-foreground text-center text-sm">
              Ao entrar em nossa plataforna você concorda com nossos termos de
              uso ou politica de privacidade.
            </p>
          </CardFooter>
        </Card>
      </section>
    </main>
  );
}

export default App;
