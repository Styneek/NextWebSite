import { MainLayout } from "@/components/layout/MainLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polityka prywatności – Baltic Pearl Apartamenty",
  description:
    "Polityka prywatności apartamentów Baltic Pearl w Ustce. Informacje o administratorze danych, celach przetwarzania, plikach cookies i prawach osób, których dane dotyczą.",
};

export default function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <div className="bg-white px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
            Polityka prywatności
          </h1>

          <p className="mt-6 text-sm text-neutral-600">
            <strong>Administratorem danych osobowych</strong> jest{" "}
            <strong>
              Apartamenty Baltic Pearl, Radosław Dziubek, ul. Wisławy Szymborskiej
              18, 76-270 Ustka
            </strong>
            .
          </p>

          <p className="mt-3 text-sm text-neutral-600">
            <strong>Użytkownikiem</strong> jest każdy podmiot korzystający ze strony
            internetowej apartamentybalticpearl.pl.
          </p>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">
              Jakie informacje zbieramy i w jakim celu?
            </h2>
            <p>
              Nasza strona internetowa wykorzystuje oraz zbiera informacje o
              odwiedzających ją osobach jedynie w takim zakresie, w jakim jest to
              niezbędne do świadczenia usług na najwyższym poziomie.
            </p>
            <p>
              W pojedynczych przypadkach możemy zbierać informacje o
              użytkownikach takie jak: adres poczty elektronicznej lub dane
              osobowo-adresowe (np. w przypadku badań ankietowych czy też
              formularzy kontaktowych).
            </p>
            <p>
              Żadne z powyższych informacji nie są przekazywane osobom trzecim w
              celach innych niż niezbędne do wykonania zamówienia lub usługi.
            </p>
            <p>
              Adresy IP naszych użytkowników są wykorzystywane w takich
              przypadkach jak: diagnoza problemów związanych z pracą naszego
              serwera, analiza naruszeń bezpieczeństwa czy też w związku z
              zarządzaniem stroną internetową. Adres IP może być również
              wykorzystywany do gromadzenia lub identyfikacji danych
              demograficznych osób odwiedzających stronę.
            </p>
            <p>
              W szczególnych przypadkach możemy dopuścić sporządzanie zbiorczych
              raportów lub ogólnych zestawień tematycznych, które mogą być
              ujawnione osobom trzecim. Zestawienia te nie zawierają danych
              pozwalających na identyfikację poszczególnych użytkowników.
            </p>
            <p>
              Uzyskiwane dane możemy przekazywać podmiotom trzecim w przypadku,
              gdy świadczą one na naszą rzecz usługi związane z obsługą strony
              internetowej, realizacją umów zawartych poprzez stronę, zbieraniem
              danych statystycznych lub usługi marketingowe (w tym remarketing).
              W każdym takim przypadku podmiot zewnętrzny jest zobowiązany do
              zachowania poufności danych.
            </p>
            <p>
              Dane mogą być przekazywane do państw spoza Europejskiego Obszaru
              Gospodarczego jedynie w przypadku, gdy łączy nas umowa z
              usługodawcą mającym siedzibę poza EOG, a państwo to zapewnia
              odpowiedni poziom ochrony danych osobowych.
            </p>
          </section>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">Cookies</h2>
            <p>
              Nasza witryna internetowa wykorzystuje pliki cookies, które służą
              ułatwieniu korzystania z zasobów strony. Cookies zawierają użyteczne
              informacje i są przechowywane na urządzeniu Użytkownika – nasz
              serwer może je odczytać przy ponownym połączeniu z tym urządzeniem.
            </p>
            <p>
              Strona wykorzystuje cookies w celach statystycznych, marketingowych
              (w tym remarketingu) oraz w celu zapewnienia prawidłowego
              funkcjonowania serwisu.
            </p>
            <p>
              Użytkownik może skonfigurować przeglądarkę internetową w taki
              sposób, aby uniemożliwić przechowywanie plików cookies na swoim
              urządzeniu. Szczegółowe informacje na ten temat znajdują się w
              dokumentacji danej przeglądarki. Wyłączenie cookies nie pozbawia
              Użytkownika dostępu do strony, może jednak utrudniać korzystanie z
              niektórych funkcji.
            </p>
            <p>
              Pliki cookies mogą być usuwane przez Użytkownika po ich zapisaniu
              przy użyciu odpowiednich funkcji przeglądarki, programów
              służących do tego celu lub narzędzi dostępnych w systemie
              operacyjnym.
            </p>
            <p>
              Więcej informacji o plikach cookies można znaleźć m.in. pod adresem{" "}
              <a
                href="https://pl.wikipedia.org/wiki/HTTP_cookie"
                className="text-sky-700 underline hover:text-sky-800"
              >
                https://pl.wikipedia.org/wiki/HTTP_cookie
              </a>
              .
            </p>
            <p>
              Informacje o politykach prywatności dostawców zewnętrznych:
              <br />
              1. Google –{" "}
              <a
                href="https://www.google.pl/intl/pl/policies"
                className="text-sky-700 underline hover:text-sky-800"
              >
                https://www.google.pl/intl/pl/policies
              </a>
              <br />
              2. Facebook –{" "}
              <a
                href="https://www.facebook.com/about/privacy/cookies"
                className="text-sky-700 underline hover:text-sky-800"
              >
                https://www.facebook.com/about/privacy/cookies
              </a>
            </p>
          </section>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">
              Ochrona prywatności osób niepełnoletnich
            </h2>
            <p>
              Nasza strona internetowa nie monitoruje i nie weryfikuje informacji
              na temat wieku użytkowników. Informacje kontaktowe (takie jak adres
              poczty elektronicznej) są wykorzystywane wyłącznie zgodnie z celem,
              w jakim zostały przekazane.
            </p>
            <p>
              Osoby niepełnoletnie nie powinny przesyłać żadnych informacji ani
              korzystać z usług oferowanych przez serwis bez wiedzy i zgody swoich
              rodziców lub opiekunów prawnych.
            </p>
          </section>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">
              Zabezpieczenia
            </h2>
            <p>
              Strona internetowa jest wyposażona w środki bezpieczeństwa mające na
              celu ochronę danych przed utratą, niewłaściwym wykorzystaniem lub
              modyfikacją. Zobowiązujemy się chronić wszelkie informacje ujawnione
              nam przez Użytkowników zgodnie z obowiązującymi przepisami.
            </p>
            <p>
              Dostęp do danych osobowych użytkowników serwisu jest restrykcyjnie
              ograniczony, tak aby informacje te nie znalazły się w rękach osób
              nieuprawnionych. Dostęp mają jedynie upoważnione osoby i podmioty,
              które są zobowiązane do zachowania poufności.
            </p>
          </section>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">
              Prawa osób, których dane dotyczą
            </h2>
            <p>
              Użytkownikom przysługuje prawo do żądania dostępu do swoich danych
              osobowych, ich sprostowania, usunięcia, ograniczenia przetwarzania,
              wniesienia sprzeciwu wobec przetwarzania oraz przeniesienia danych
              do innego administratora.
            </p>
            <p>
              Użytkownik może w dowolnym momencie cofnąć wyrażoną zgodę na
              przetwarzanie danych osobowych. Cofnięcie zgody nie wpływa na
              zgodność z prawem przetwarzania, którego dokonano przed jej
              cofnięciem.
            </p>
            <p>
              Osobie, której dane dotyczą, przysługuje również prawo do wniesienia
              skargi do organu nadzorczego właściwego w sprawach ochrony danych
              osobowych.
            </p>
          </section>

          <section className="mt-10 space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900">Kontakt</h2>
            <p>
              Wszelkie pytania dotyczące niniejszej polityki prywatności, zasad
              przetwarzania danych osobowych lub chęci skorzystania z przysługujących
              praw prosimy kierować do Administratora danych:
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:biuro@apartamentybalticpearl.pl"
                className="text-sky-700 underline hover:text-sky-800"
              >
                biuro@apartamentybalticpearl.pl
              </a>
              <br />
              <strong>Adres korespondencyjny:</strong> Apartamenty Baltic Pearl,
              ul. Wisławy Szymborskiej 18, 76-270 Ustka
            </p>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}

