document.documentElement.classList.add("js");

// menu di HP
      const nav = document.getElementById("menu"),
        tombol = document.querySelector(".buka"),
        kepala = document.querySelector(".menu");
      const atur = (b) => {
        nav.classList.toggle("tampil", b);
        tombol.setAttribute("aria-expanded", b);
        tombol.textContent = b ? "Tutup" : "Menu";
      };
      tombol.addEventListener("click", () =>
        atur(!nav.classList.contains("tampil")),
      );
      nav.addEventListener("click", () => atur(false));

      // menu mengikuti posisi halaman
      const tautan = [...nav.querySelectorAll("a")];
      function gulir() {
        kepala.classList.toggle("turun", scrollY > 30);
        let kini = null;
        tautan.forEach((a) => {
          if (
            document.querySelector(a.hash).getBoundingClientRect().top <
            innerHeight * 0.4
          )
            kini = a;
        });
        tautan.forEach((a) => a.classList.toggle("aktif", a === kini));
      }
      addEventListener("scroll", gulir, { passive: true });
      gulir();

      // isi muncul pelan saat digulir
      const intip = new IntersectionObserver(
        (x) =>
          x.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("ada");
              intip.unobserve(e.target);
            }
          }),
        { threshold: 0.1 },
      );
      document.querySelectorAll(".naik").forEach((e) => intip.observe(e));


