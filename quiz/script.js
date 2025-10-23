$(function() {
  let pytania = [
    {p:"Ilu zawodników gra w jednej drużynie koszykówki na boisku?", o:["4","5","6"], c:1},
    {p:"Ilu zawodników jest w drużynie siatkówki na boisku?", o:["5","6","7"], c:1},
    {p:"Ilu zawodników gra w jednej drużynie piłki ręcznej?", o:["5","6","7"], c:2},
    {p:"W jakim sporcie zdobywa się punkty za wsady?", o:["Koszykówka","Siatkówka","Rugby"], c:0}
  ];

  let i = 0;
  let odp = JSON.parse(localStorage.getItem("odp")) || {};

  function pokaz() {
    let q = pytania[i];
    let html = "<h3>" + q.p + "</h3>";
    q.o.forEach((a, n) => {
      let checked = odp[i] == n ? "checked" : "";
      html += "<label><input type='radio' name='pyt' value='" + n + "' " + checked + "> " + a + "</label><br>";
    });
    $("#quiz").html(html);
  }

  $("#dalej").click(function() {
    let val = $("input[name='pyt']:checked").val();
    if (val !== undefined) {
      odp[i] = val;
      localStorage.setItem("odp", JSON.stringify(odp));
    }
    if (i < pytania.length - 1) {
      i++;
      pokaz();
    } else {
      let wynik = 0;
      pytania.forEach((q, x) => { if (odp[x] == q.c) wynik++; });
      $("#quiz").html("<h2>Wynik: " + wynik + "/" + pytania.length + "</h2><button id='start'>Jeszcze raz</button>");
      $("#dalej").hide();
    }
  });

  $(document).on("click", "#start", function() {
    localStorage.removeItem("odp");
    location.reload();
  });

  pokaz();
});
