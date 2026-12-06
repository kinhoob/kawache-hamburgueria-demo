/* Kawache · prévia de demonstração.
   Este arquivo substitui o servidor (server.mjs + SQLite) por dados de exemplo no navegador.
   Nada é enviado para a internet: pedidos e alterações ficam só neste aparelho (localStorage). */
(function () {
  var BASE = '/kawache-hamburgueria-demo';
  window.KAWACHE_BASE = BASE;
  window.KAWACHE_QR = {"1": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20zIDBoM20zIDBoMm0xIDBoMW0xIDBoMm0yIDBoMW0zIDBoNG0zIDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTIgMGgybTUgMGg0bTMgMGg0bTQgMGgzbTEgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDRtMiAwaDFtMSAwaDRtMyAwaDJtMiAwaDJtMyAwaDJtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW0xIDBoMW0yIDBoMW0xIDBoMW0yIDBoMW0xIDBoNW0yIDBoMW0zIDBoM20zIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgybTIgMGgxbTEgMGgybTEgMGgxbTEgMGg2bTQgMGgybTEgMGgxbTEgMGgzbTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtMSAwaDFtMSAwaDJtNSAwaDFtMiAwaDFtMyAwaDJtMiAwaDFtMiAwaDJtNSAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTIgMTEuNWg1bTIgMGgybTIgMGgybTMgMGgxbTEgMGgzbTMgMGgzTTQgMTIuNWgxbTEgMGg1bTIgMGgxbTEgMGgxbTEgMGg1bTIgMGg1bTQgMGgzbTIgMGgxbTMgMGg1TTQgMTMuNWgxbTMgMGgxbTMgMGg0bTEgMGgxbTEgMGgxbTIgMGgxbTIgMGg1bTEgMGgxbTEgMGgybTQgMGgybTMgMGgxbTIgMGgyTTQgMTQuNWgybTMgMGg0bTEgMGg1bTIgMGgzbTEgMGgxbTIgMGgzbTYgMGgzbTEgMGgzbTIgMGgyTTQgMTUuNWgxbTQgMGgxbTIgMGgxbTMgMGgybTEgMGgxbTEgMGgxbTUgMGg1bTIgMGgxbTEgMGgybTIgMGgxbTIgMGg0TTUgMTYuNWgzbTIgMGgzbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgzbTEgMGgybTEgMGgzbTEgMGg0bTEgMGgzbTEgMGgxbTYgMGgxTTYgMTcuNWg0bTIgMGgybTIgMGg0bTYgMGgybTMgMGg0bTEgMGgxbTIgMGgzbTEgMGgybTEgMGgyTTUgMTguNWgybTMgMGgybTIgMGgybTMgMGgybTEgMGgxbTIgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTQgMGg0bTEgMGgybTEgMGgzTTQgMTkuNWgzbTkgMGgxbTEgMGg0bTEgMGgxbTIgMGgzbTIgMGgybTEgMGgxbTEgMGgybTEgMGgybTEgMGg2TTUgMjAuNWgybTMgMGgxbTEgMGgxbTMgMGg1bTEgMGg0bTMgMGgybTQgMGgxbTkgMGgxTTQgMjEuNWgxbTMgMGgxbTMgMGgxbTEgMGg1bTcgMGgxbTIgMGgxbTQgMGgzbTIgMGgzbTIgMGgxbTEgMGgxbTEgMGgxTTQgMjIuNWgxbTEgMGg1bTEgMGgybTEgMGgybTIgMGgybTEgMGgxbTEgMGgxbTEgMGgzbTEgMGgxbTEgMGgxbTIgMGgybTEgMGgybTIgMGgybTEgMGgxbTEgMGgxTTQgMjMuNWgxbTEgMGgybTMgMGg0bTIgMGgxbTMgMGgxbTEgMGgxbTEgMGgxbTMgMGg0bTEgMGgxbTQgMGgxbTEgMGg4TTUgMjQuNWgybTEgMGg1bTMgMGgxbTIgMGg0bTEgMGg1bTEgMGgxbTIgMGgzbTEgMGgybTEgMGg1bTMgMGgxTTQgMjUuNWg1bTMgMGgxbTIgMGgxbTEgMGg0bTEgMGgxbTEgMGgxbTMgMGgzbTMgMGgybTQgMGgxbTMgMGgzbTEgMGgxTTQgMjYuNWgybTIgMGgxbTEgMGgxbTEgMGgybTUgMGgxbTIgMGgzbTEgMGgxbTEgMGgxbTYgMGgxbTEgMGg0bTEgMGgxbTEgMGgxbTEgMGgyTTQgMjcuNWgybTIgMGgxbTMgMGgxbTEgMGgybTEgMGgxbTEgMGg0bTEgMGgxbTMgMGgybTIgMGgybTEgMGg0bTEgMGgxbTMgMGg1TTQgMjguNWgybTEgMGg3bTEgMGgybTEgMGgzbTEgMGgxbTEgMGg2bTMgMGgxbTEgMGgxbTQgMGg2TTUgMjkuNWgxbTEgMGgxbTQgMGgxNm0xIDBoMW00IDBoMm02IDBoMW0yIDBoMm0xIDBoMU00IDMwLjVoM20zIDBoMm0yIDBoMW00IDBoMW0xIDBoMW0yIDBoMW01IDBoM200IDBoNW0xIDBoMW0xIDBoM000IDMxLjVoMW0xIDBoMm0zIDBoMm0xIDBoMW0yIDBoMm0yIDBoM20xIDBoMW0xIDBoNG0yIDBoNG0yIDBoMW0yIDBoM20xIDBoMU00IDMyLjVoMm0xIDBoMm0xIDBoMW0yIDBoM20xIDBoM20yIDBoMm01IDBoM20zIDBoMW0yIDBoMW0zIDBoMW0xIDBoMW0yIDBoMk00IDMzLjVoM20yIDBoMW00IDBoM20xIDBoMW01IDBoNG0xIDBoMW00IDBoMm0zIDBoMW0yIDBoMW0yIDBoNE00IDM0LjVoMW01IDBoNW0zIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW0yIDBoNG0yIDBoMm0yIDBoMm0zIDBoMW0xIDBoMW0xIDBoMU00IDM1LjVoMW0xIDBoMW0yIDBoMW00IDBoMW0yIDBoMm0yIDBoN20zIDBoM20yIDBoMm0xIDBoMW0yIDBoMm0xIDBoM001IDM2LjVoM20yIDBoM20xIDBoM20xIDBoNm01IDBoMW01IDBoMW0xIDBoMm0xIDBoM20xIDBoMW0zIDBoMU0xMyAzNy41aDJtMiAwaDFtMSAwaDFtMSAwaDFtMSAwaDJtMiAwaDFtNCAwaDNtNCAwaDNtMSAwaDFtMiAwaDFtMSAwaDFNOCAzOC41aDFtMSAwaDFtMiAwaDFtMiAwaDVtNCAwaDFtMSAwaDRtMSAwaDFtMyAwaDNtMSAwaDJtMSAwaDFtMSAwaDNNNSAzOS41aDRtMyAwaDJtMyAwaDFtMyAwaDFtMiAwaDFtMiAwaDJtMiAwaDNtMyAwaDRtMSAwaDdNNCA0MC41aDFtMiAwaDJtMSAwaDFtMSAwaDJtMSAwaDJtMSAwaDVtMSAwaDZtMyAwaDNtMiAwaDFtMSAwaDVtMiAwaDJNMTIgNDEuNWgxbTEgMGgybTIgMGgxbTIgMGgxbTIgMGgxbTMgMGgxbTIgMGgxbTEgMGgybTQgMGgybTMgMGgzbTEgMGgxTTQgNDIuNWg3bTIgMGgxbTEgMGgxbTEgMGgybTMgMGgzbTEgMGgxbTEgMGgybTYgMGg1bTEgMGgxbTEgMGgxbTEgMGgyTTQgNDMuNWgxbTUgMGgxbTEgMGgxbTIgMGgxbTIgMGgxbTIgMGg0bTMgMGgxbTIgMGgzbTIgMGgxbTEgMGgzbTMgMGg0TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTIgMGg1bTIgMGg1bTEgMGgxbTIgMGgxbTEgMGgxbTEgMGg5TTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTcgMGgxbTEgMGgybTEgMGgxbTEgMGgybTMgMGgxbTEgMGgxbTUgMGgybTEgMGgzbTIgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTEgMGgybTIgMGgybTMgMGgxbTUgMGgxbTIgMGgxbTIgMGgxbTEgMGgxbTEgMGg1bTMgMGgzTTQgNDcuNWgxbTUgMGgxbTIgMGgxbTMgMGgxbTIgMGgybTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTQgMGgyTTQgNDguNWg3bTEgMGgzbTQgMGgxbTMgMGgxbTIgMGg0bTIgMGgxbTIgMGgxbTYgMGgybTMgMGgxIi8+PC9zdmc+Cg==", "2": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20zIDBoNW0yIDBoMW0xIDBoMW0xIDBoMm0yIDBoMW0zIDBoNW0yIDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTggMGgxbTEgMGgzbTMgMGg0bTQgMGgybTIgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDFtMiAwaDFtMiAwaDFtMSAwaDFtMiAwaDFtMyAwaDJtMiAwaDJtMiAwaDNtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW0yIDBoN20yIDBoMW0zIDBoM20zIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTEgMGg3bTQgMGgybTEgMGgxbTEgMGgzbTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtMSAwaDFtMSAwaDJtMyAwaDNtMiAwaDFtMyAwaDJtMiAwaDFtMiAwaDFtNiAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTIgMTEuNWgxbTIgMGgybTYgMGgybTMgMGgxbTEgMGgzbTMgMGgzTTQgMTIuNWgxbTEgMGg1bTIgMGgybTIgMGg1bTIgMGg1bTQgMGgzbTIgMGgxbTMgMGg1TTQgMTMuNWgxbTQgMGgxbTEgMGgzbTIgMGgybTEgMGgxbTIgMGgxbTQgMGgzbTEgMGgxbTEgMGgybTQgMGgybTMgMGgxbTIgMGgyTTggMTQuNWg1bTEgMGgxbTIgMGgxbTMgMGgzbTEgMGgxbTIgMGgzbTYgMGgzbTEgMGgzbTIgMGgyTTUgMTUuNWgxbTIgMGgybTIgMGgxbTUgMGgybTEgMGgxbTUgMGg1bTEgMGgybTEgMGgybTIgMGgxbTQgMGgyTTUgMTYuNWgzbTIgMGgzbTEgMGgxbTEgMGgxbTEgMGgybTEgMGgzbTEgMGgxbTIgMGgzbTEgMGgybTEgMGgxbTEgMGgzbTEgMGgxbTYgMGgxTTQgMTcuNWg0bTQgMGgybTEgMGg1bTYgMGgybTMgMGg0bTEgMGgxbTIgMGgzbTIgMGgxbTEgMGgxTTUgMTguNWgybTIgMGgzbTIgMGgzbTIgMGgybTEgMGg1bTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTIgMGg0bTEgMGgxbTEgMGg0TTUgMTkuNWgybTExIDBoNG0xIDBoMW0yIDBoM20yIDBoMm0xIDBoMW0xIDBoMm0xIDBoMm0xIDBoNk02IDIwLjVoMm0yIDBoMW0xIDBoMW0zIDBoNG0yIDBoMm0xIDBoMW0xIDBoNG00IDBoMW05IDBoMU00IDIxLjVoMW0xIDBoMW0xIDBoMW0zIDBoMW0xIDBoNG0xIDBoMm0yIDBoMW0yIDBoMW0yIDBoMW00IDBoM20yIDBoM20yIDBoMW0zIDBoMU00IDIyLjVoMW0xIDBoMW0xIDBoM20xIDBoMW0xIDBoM203IDBoMW0xIDBoM20xIDBoMW0xIDBoMW0yIDBoMm0xIDBoMm0yIDBoMm0zIDBoMU00IDIzLjVoMW0xIDBoMW01IDBoMm0zIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0zIDBoNG0xIDBoMW0yIDBoM20yIDBoN001IDI0LjVoMW0xIDBoOG0xIDBoMW0zIDBoM20xIDBoNW0xIDBoMW0yIDBoM20xIDBoOG0zIDBoMU00IDI1LjVoMm0xIDBoMm0zIDBoMW0yIDBoMW0xIDBoMm01IDBoMW0zIDBoM20zIDBoMm00IDBoMW0zIDBoM20xIDBoMU00IDI2LjVoM20xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW01IDBoMW0xIDBoM20xIDBoMW0xIDBoMW02IDBoMW0xIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW0xIDBoMk00IDI3LjVoM20xIDBoMW0zIDBoMW0yIDBoMW0xIDBoMW0xIDBoNG0xIDBoMW0zIDBoMm0yIDBoMm0xIDBoNG0xIDBoMW0zIDBoNU00IDI4LjVoMm0xIDBoNm0xIDBoMm0yIDBoM20xIDBoMW0xIDBoNm0zIDBoMW0xIDBoMW00IDBoNk01IDI5LjVoMW0xIDBoMW0zIDBoMW0xIDBoMm0yIDBoMTFtMSAwaDFtNCAwaDJtNCAwaDFtMSAwaDFtMiAwaDJtMSAwaDFNNSAzMC41aDJtMyAwaDNtMSAwaDFtMiAwaDNtMSAwaDFtMiAwaDFtNSAwaDNtNCAwaDRtMiAwaDFtMSAwaDNNNSAzMS41aDNtNiAwaDNtNCAwaDNtMSAwaDFtMSAwaDRtMiAwaDFtMSAwaDJtMiAwaDFtMSAwaDRtMSAwaDFNNyAzMi41aDFtMiAwaDFtMiAwaDJtMiAwaDNtMiAwaDJtNSAwaDNtMSAwaDFtMSAwaDFtMiAwaDFtMyAwaDFtMSAwaDFtMiAwaDJNNSAzMy41aDJtMiAwaDFtMSAwaDFtMiAwaDRtNiAwaDRtMSAwaDFtNCAwaDJtMyAwaDFtMiAwaDFtMiAwaDNNOCAzNC41aDFtMSAwaDFtMiAwaDJtNSAwaDJtMSAwaDFtMiAwaDFtMSAwaDRtMiAwaDJtMiAwaDJtMyAwaDFtMSAwaDFtMSAwaDFNNCAzNS41aDFtMSAwaDFtNCAwaDJtMSAwaDRtMyAwaDRtMSAwaDJtMyAwaDNtMiAwaDJtMSAwaDFtMiAwaDJtMSAwaDNNNCAzNi41aDFtMiAwaDFtMiAwaDNtMSAwaDRtMiAwaDVtNCAwaDFtNSAwaDFtMSAwaDJtMSAwaDRtMyAwaDJNNSAzNy41aDFtMSAwaDJtNCAwaDJtNCAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtNCAwaDNtNCAwaDNtMyAwaDJtMSAwaDFNOCAzOC41aDFtMSAwaDFtMiAwaDJtMSAwaDVtMyAwaDJtMSAwaDFtMSAwaDJtMSAwaDFtMyAwaDNtMSAwaDJtMiAwaDFtMiAwaDFNNSAzOS41aDRtMyAwaDJtMyAwaDFtNiAwaDFtMiAwaDJtMiAwaDNtNCAwaDNtMSAwaDJtMiAwaDNNNCA0MC41aDFtMiAwaDJtMSAwaDFtMSAwaDFtMiAwaDJtMSAwaDRtMiAwaDZtMyAwaDNtMSAwaDJtMSAwaDZtMSAwaDJNMTIgNDEuNWg0bTIgMGgxbTIgMGgybTEgMGgxbTMgMGgxbTIgMGgxbTEgMGg0bTIgMGgybTMgMGgzbTEgMGgxTTQgNDIuNWg3bTQgMGgxbTEgMGgybTIgMGgxbTEgMGgybTEgMGgxbTEgMGgybTUgMGgxbTIgMGgzbTEgMGgxbTEgMGgxbTEgMGgyTTQgNDMuNWgxbTUgMGgxbTEgMGgybTEgMGgxbTIgMGgybTEgMGg0bTMgMGgxbTIgMGgzbTIgMGgxbTEgMGgzbTMgMGg0TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGg3bTMgMGg1bTEgMGgxbTIgMGgxbTEgMGgxbTEgMGg5TTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTUgMGgxbTEgMGgybTEgMGgxbTEgMGgybTMgMGgxbTEgMGgxbTQgMGgxbTEgMGgxbTEgMGgzbTIgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTEgMGgybTEgMGgxbTUgMGgxbTUgMGgxbTIgMGgxbTIgMGgxbTEgMGgxbTEgMGgybTEgMGgybTMgMGgzTTQgNDcuNWgxbTUgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGgybTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTQgMGgyTTQgNDguNWg3bTEgMGg1bTEgMGgybTMgMGgxbTIgMGg0bTIgMGgxbTIgMGgxbTYgMGgybTMgMGgxIi8+PC9zdmc+Cg==", "3": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20xIDBoMW0zIDBoNW0zIDBoMm0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW01IDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTEgMGgybTMgMGg2bTEgMGgybTEgMGgybTIgMGgxbTcgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDJtMSAwaDFtMSAwaDJtMSAwaDFtNSAwaDRtMSAwaDFtNSAwaDFtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW0yIDBoM20xIDBoMm0yIDBoM201IDBoOW0xIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgzbTMgMGgxbTEgMGg3bTEgMGgxbTMgMGgxbTEgMGgxbTEgMGgzbTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtMyAwaDFtNCAwaDFtNCAwaDFtMyAwaDJtMSAwaDFtMSAwaDFtMiAwaDFtNSAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTMgMTEuNWgxbTEgMGg2bTMgMGgxbTMgMGgybTIgMGgxbTIgMGgxbTIgMGgzTTQgMTIuNWgxbTIgMGg3bTEgMGgybTEgMGgybTEgMGgxbTEgMGg3bTIgMGgzbTYgMGgxbTIgMGgxbTEgMGgzTTQgMTMuNWgxbTEgMGgzbTQgMGg2bTEgMGgxbTEgMGgxbTEgMGgxbTEgMGg1bTEgMGgzbTEgMGg1bTEgMGgybTMgMGgxTTQgMTQuNWgxbTEgMGgxbTIgMGgybTEgMGgxbTEgMGgybTEgMGgybTMgMGgzbTEgMGg0bTMgMGgxbTIgMGgzbTIgMGgxbTEgMGgxbTEgMGg0TTcgMTUuNWgxbTQgMGgzbTIgMGgxbTIgMGgxbTQgMGgybTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTUgMGgxTTUgMTYuNWgxbTEgMGg0bTUgMGgybTEgMGgybTEgMGgxbTEgMGg1bTUgMGgxbTEgMGgybTQgMGgxbTEgMGgybTEgMGgxTTUgMTcuNWgxbTUgMGgxbTQgMGgxbTYgMGg1bTEgMGgybTEgMGg0bTEgMGgxbTEgMGgybTEgMGgzbTEgMGgyTTUgMTguNWgybTIgMGgybTUgMGgxbTEgMGgybTIgMGg0bTIgMGgzbTQgMGgxbTEgMGgxbTEgMGg0bTEgMGg0TTQgMTkuNWgxbTIgMGgybTMgMGgzbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgzbTQgMGgxbTMgMGgxbTMgMGgzbTQgMGg0TTQgMjAuNWgybTEgMGgxbTEgMGgybTQgMGgybTMgMGg2bTEgMGgzbTMgMGgxbTEgMGgybTIgMGgxbTIgMGgxTTUgMjEuNWgxbTMgMGgxbTIgMGgybTIgMGg0bTEgMGgxbTMgMGgxbTEgMGgxbTEgMGgxbTEgMGg4bTEgMGgybTEgMGgxbTQgMGgxTTQgMjIuNWg0bTIgMGgybTIgMGgxbTEgMGg4bTQgMGgybTMgMGgxbTcgMGgxbTEgMGgybTEgMGgxbTEgMGgxTTQgMjMuNWgzbTYgMGgxbTQgMGgxbTIgMGgxbTIgMGgxbTcgMGgxbTEgMGgzbTIgMGgxbTQgMGgzTTYgMjQuNWgxbTEgMGg3bTEgMGgybTIgMGgxMW0xIDBoM20zIDBoOG0xIDBoMk00IDI1LjVoMm0yIDBoMW0zIDBoNG0xIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW0zIDBoMm0xIDBoMm0xIDBoMW0zIDBoM20zIDBoM000IDI2LjVoM20xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMW0yIDBoMm0xIDBoNG0xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoNU00IDI3LjVoM20xIDBoMW0zIDBoM20yIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW0zIDBoMm0xIDBoMW0zIDBoMm0yIDBoMm0zIDBoMW0xIDBoM000IDI4LjVoMW0xIDBoN20zIDBoMm0xIDBoMW0xIDBoOG0xIDBoMW0xIDBoMW0zIDBoMW0xIDBoN20yIDBoMk02IDI5LjVoMW00IDBoMW0zIDBoMm0zIDBoM20zIDBoMm0yIDBoMm0yIDBoMW0xIDBoMm0zIDBoMW0xIDBoMW0xIDBoM002IDMwLjVoMW0xIDBoMW0xIDBoM20yIDBoMW0xIDBoMW0xIDBoM20xIDBoMm0xIDBoMW0yIDBoM20zIDBoMW0xIDBoMW0yIDBoMm0xIDBoNE01IDMxLjVoMW0yIDBoMW0yIDBoMW0xIDBoMW0yIDBoMW0yIDBoNm0xIDBoNG0xIDBoMm0yIDBoMW0xIDBoM20xIDBoMW00IDBoMW0xIDBoMU02IDMyLjVoMm0xIDBoMm0yIDBoMm0xIDBoMW0yIDBoMW0xIDBoNG0yIDBoMW0xIDBoMW0xIDBoMW0zIDBoMm0xIDBoMm00IDBoMm0xIDBoMU01IDMzLjVoNG0zIDBoMm0xIDBoMm0xIDBoNG0yIDBoMW00IDBoMW0xIDBoNW0xIDBoMm0zIDBoM20xIDBoMU00IDM0LjVoMW0xIDBoMW0yIDBoMm0xIDBoMm0xIDBoMW0xIDBoMm01IDBoMW0xIDBoM20yIDBoNG0xIDBoMW00IDBoNG0zIDBoMU01IDM1LjVoMW0xIDBoMm0yIDBoNW0zIDBoMW0xIDBoMm0zIDBoMm0xIDBoMm0xIDBoMm0xIDBoMW0zIDBoMW0xIDBoMW0zIDBoMk05IDM2LjVoMm0xIDBoMW0yIDBoNG0yIDBoMm0xIDBoMW0xIDBoMW01IDBoMW00IDBoMW0yIDBoMW0xIDBoMm00IDBoMU02IDM3LjVoMW01IDBoMW01IDBoNG0xIDBoMm0xIDBoMm0yIDBoMm0xIDBoMm0xIDBoMTFNOCAzOC41aDFtMSAwaDFtMSAwaDZtMyAwaDJtMiAwaDFtMiAwaDJtMiAwaDJtMyAwaDZtMiAwaDFtMSAwaDJNNSAzOS41aDRtMyAwaDFtMiAwaDFtMSAwaDFtMSAwaDFtMSAwaDNtMSAwaDJtMSAwaDFtNyAwaDNtMSAwaDFtMSAwaDFtMyAwaDNNNCA0MC41aDFtMiAwaDJtMSAwaDJtMSAwaDJtMSAwaDJtMSAwaDFtMSAwaDJtMSAwaDVtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDJtMSAwaDZtMSAwaDFNMTIgNDEuNWgybTEgMGgxbTEgMGgxbTEgMGgybTEgMGgzbTMgMGgzbTIgMGgzbTEgMGgxbTEgMGgybTMgMGg0TTQgNDIuNWg3bTEgMGgxbTIgMGgxbTIgMGgybTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTMgMGgxbTMgMGg1bTEgMGgxbTEgMGgxbTEgMGgxTTQgNDMuNWgxbTUgMGgxbTEgMGgxbTIgMGgxbTcgMGgybTMgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTEgMGgybTMgMGg1TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTQgMGgxbTEgMGgybTMgMGg1bTYgMGg0bTEgMGg1bTMgMGgxTTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTIgMGgybTIgMGgxbTMgMGgxbTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgybTIgMGg1bTYgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTIgMGgybTIgMGgybTEgMGgxbTIgMGgybTEgMGgxbTIgMGgxbTIgMGgxbTMgMGgybTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxTTQgNDcuNWgxbTUgMGgxbTQgMGgzbTEgMGgzbTEgMGgxbTEgMGgybTMgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGg0bTEgMGg0TTQgNDguNWg3bTEgMGgybTEgMGgybTEgMGgzbTYgMGgybTkgMGgxbTIgMGg0Ii8+PC9zdmc+Cg==", "4": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20xIDBoMW0zIDBoMW0xIDBoMm00IDBoMm0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW01IDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTEgMGgybTMgMGg0bTMgMGgybTEgMGgybTIgMGgxbTUgMGgxbTEgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDJtMyAwaDRtMSAwaDFtMyAwaDFtMSAwaDFtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW00IDBoMW0xIDBoM20xIDBoM201IDBoOW0xIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgybTEgMGgybTUgMGg3bTEgMGgxbTMgMGgybTEgMGg0bTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtMyAwaDFtNSAwaDFtMyAwaDFtMyAwaDJtMSAwaDFtMSAwaDFtMSAwaDNtNCAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTMgMTEuNWg2bTEgMGgxbTMgMGgxbTMgMGgybTIgMGgxbTIgMGgxbTIgMGgxbTEgMGgxTTQgMTIuNWgxbTIgMGgxMG0xIDBoMm0xIDBoMW0xIDBoN20yIDBoM202IDBoMW0yIDBoMW0xIDBoM000IDEzLjVoMW0xIDBoMm0xIDBoMW0zIDBoMW0yIDBoM20xIDBoMW0xIDBoMW0xIDBoN20xIDBoM20xIDBoNW0xIDBoMm0zIDBoMU00IDE0LjVoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoM201IDBoM20xIDBoNG0zIDBoMW0yIDBoM20yIDBoMW0xIDBoMW0xIDBoNE03IDE1LjVoM20yIDBoM20yIDBoMm0xIDBoMW00IDBoMm0xIDBoM20xIDBoM20xIDBoMW0xIDBoM20zIDBoMW0xIDBoMU00IDE2LjVoMm0xIDBoMm0xIDBoMW02IDBoMW0xIDBoMm0xIDBoMW0xIDBoNW03IDBoMm00IDBoMW0xIDBoMm0xIDBoMU00IDE3LjVoMW02IDBoMW0xMSAwaDRtMSAwaDNtMSAwaDRtMSAwaDFtMSAwaDJtMSAwaDFtMyAwaDFNNiAxOC41aDFtMyAwaDFtNSAwaDFtMSAwaDJtMiAwaDFtMiAwaDFtMSAwaDRtMiAwaDFtMSAwaDFtMSAwaDFtMSAwaDlNNCAxOS41aDJtMSAwaDJtMyAwaDNtMyAwaDFtMiAwaDFtMSAwaDNtNCAwaDFtMyAwaDFtMyAwaDNtNCAwaDNNNSAyMC41aDFtMSAwaDFtMSAwaDJtNCAwaDJtMiAwaDRtMSAwaDJtMSAwaDNtMyAwaDFtMSAwaDJtMiAwaDFtMiAwaDFtNCAwaDFNOSAyMS41aDFtMiAwaDJtMiAwaDFtMSAwaDJtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDhtMSAwaDJtMSAwaDFtMSAwaDFtMiAwaDFNNCAyMi41aDRtMiAwaDJtMSAwaDFtMiAwaDRtMyAwaDFtNCAwaDJtMyAwaDFtNyAwaDFtMSAwaDJtMSAwaDFtMSAwaDFNNCAyMy41aDJtMSAwaDFtMyAwaDFtMiAwaDFtMyAwaDFtMSAwaDJtMiAwaDFtNyAwaDFtMSAwaDFtMSAwaDFtMiAwaDFtNCAwaDNNOCAyNC41aDZtMiAwaDJtMSAwaDFtMSAwaDEwbTEgMGgzbTUgMGg1bTIgMGgyTTQgMjUuNWgzbTEgMGgxbTMgMGgxbTIgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTMgMGgybTEgMGgybTEgMGg3bTMgMGgzTTQgMjYuNWg1bTEgMGgxbTEgMGgybTEgMGgxbTIgMGgybTEgMGg0bTEgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTEgMGg1TTQgMjcuNWgybTIgMGgxbTMgMGgzbTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTMgMGgybTEgMGgxbTMgMGgybTIgMGgybTMgMGgxbTEgMGgzTTQgMjguNWgxbTEgMGgxMm0xIDBoMW0xIDBoOG0xIDBoMW0xIDBoMW0zIDBoMW0xIDBoN20yIDBoMk02IDI5LjVoMW00IDBoMW0xIDBoMm0xIDBoMW0zIDBoM20zIDBoMm0yIDBoMm0yIDBoMW0xIDBoMm0xIDBoMW0zIDBoMW0xIDBoM002IDMwLjVoMW0xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMm0yIDBoM20xIDBoMm0xIDBoMW0yIDBoM20zIDBoMW0xIDBoMW0yIDBoMW0yIDBoNE01IDMxLjVoMW0yIDBoMW0yIDBoM20yIDBoMW0xIDBoN20xIDBoNG0xIDBoMm0xIDBoMm0xIDBoM20xIDBoMm0zIDBoMW0xIDBoMU00IDMyLjVoOG0xIDBoNG0xIDBoMm0xIDBoNG0yIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMm0xIDBoMm00IDBoMm0xIDBoMU00IDMzLjVoNm0xIDBoMW0xIDBoMW0yIDBoMW0xIDBoNG0yIDBoMW00IDBoMW0xIDBoNW0xIDBoMm0zIDBoM20xIDBoMk01IDM0LjVoMm0zIDBoMW0xIDBoMm0xIDBoMW0xIDBoMm01IDBoMW0yIDBoMm0yIDBoNG0xIDBoMW00IDBoNG0zIDBoMU03IDM1LjVoM20xIDBoNW0zIDBoMW0xIDBoMm0yIDBoMW0xIDBoMW0xIDBoMm0xIDBoMm0xIDBoMW0zIDBoMW0xIDBoMW0zIDBoNE00IDM2LjVoMW0yIDBoMW0xIDBoMm0xIDBoMW0yIDBoNW0xIDBoMm0yIDBoMm01IDBoMW00IDBoMW0yIDBoMW0xIDBoMW00IDBoMk01IDM3LjVoMW0zIDBoMW0yIDBoMW00IDBoNW0xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMm0xIDBoMm0xIDBoMTBNOCAzOC41aDFtMSAwaDFtMSAwaDFtMiAwaDNtMiAwaDNtMSAwaDJtMiAwaDJtMiAwaDJtMyAwaDZtMSAwaDJtMSAwaDJNNSAzOS41aDRtMyAwaDFtMiAwaDFtMSAwaDFtMiAwaDFtNCAwaDJtMSAwaDFtNyAwaDNtMSAwaDFtMSAwaDNtMSAwaDNNNCA0MC41aDFtMiAwaDJtMSAwaDJtNCAwaDJtMSAwaDFtMSAwaDFtMiAwaDVtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMiAwaDZtMSAwaDFNMTIgNDEuNWgxbTIgMGgxbTEgMGgxbTEgMGgzbTEgMGgybTMgMGgzbTIgMGgybTIgMGgxbTEgMGgybTMgMGg0TTQgNDIuNWg3bTEgMGgxbTIgMGgxbTIgMGgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTMgMGgxbTMgMGgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxTTQgNDMuNWgxbTUgMGgxbTEgMGg0bTQgMGg1bTMgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTEgMGgybTMgMGg1TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTEgMGg0bTEgMGg1bTYgMGg0bTEgMGg1bTMgMGgxTTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGg1bTIgMGgxbTEgMGgzbTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgybTIgMGgybTIgMGgxbTYgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTIgMGgybTIgMGgxbTIgMGgxbTIgMGgybTEgMGgxbTIgMGgxbTIgMGgxbTMgMGgybTEgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxTTQgNDcuNWgxbTUgMGgxbTQgMGgxbTIgMGg0bTEgMGgxbTEgMGgybTMgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGg0bTEgMGg0TTQgNDguNWg3bTEgMGgybTEgMGgybTIgMGgybTYgMGgybTkgMGgxbTIgMGg0Ii8+PC9zdmc+Cg==", "5": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20xIDBoMW0zIDBoMW0xIDBoM20zIDBoMm0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW01IDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTEgMGgzbTIgMGgzbTIgMGgxbTEgMGgybTEgMGgybTIgMGgxbTcgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDFtMiAwaDFtMSAwaDJtNyAwaDRtMSAwaDFtNCAwaDJtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW00IDBoMW0xIDBoMm0yIDBoM201IDBoNm0xIDBoMW0yIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgybTEgMGgybTIgMGgzbTEgMGg2bTEgMGgxbTMgMGgxbTMgMGgzbTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtMiAwaDJtOSAwaDFtMyAwaDJtMSAwaDFtMSAwaDFtMyAwaDFtNCAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTQgMTEuNWg3bTMgMGgxbTMgMGgybTIgMGgxbTIgMGgxbTIgMGgxbTEgMGgxTTQgMTIuNWgxbTIgMGg2bTEgMGgxbTEgMGgxbTEgMGgybTEgMGgxbTEgMGg3bTIgMGgzbTYgMGgxbTIgMGgxbTEgMGgzTTQgMTMuNWgxbTEgMGgybTYgMGg1bTEgMGgxbTEgMGgxbTEgMGg3bTEgMGgzbTEgMGg1bTEgMGgybTMgMGgxTTYgMTQuNWgxbTEgMGgxbTEgMGgxbTMgMGgxbTIgMGgxbTQgMGgzbTIgMGgzbTMgMGgxbTIgMGgzbTIgMGgxbTEgMGgxbTEgMGg0TTcgMTUuNWgxbTEgMGgxbTIgMGgzbTUgMGgxbTQgMGgybTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTIgMGgxbTIgMGgxTTQgMTYuNWgybTEgMGgxbTEgMGgybTQgMGg2bTEgMGgxbTEgMGgxbTIgMGgybTQgMGgybTEgMGgybTQgMGgxbTEgMGgybTEgMGgxTTUgMTcuNWgxbTIgMGgxbTIgMGgxbTMgMGgxbTcgMGg0bTIgMGgybTEgMGg0bTEgMGgxbTEgMGgybTEgMGgxbTMgMGgzTTQgMTguNWgzbTMgMGgxbTQgMGgxbTMgMGgxbTIgMGg0bTEgMGg0bTIgMGgxbTEgMGgxbTEgMGgxbTEgMGg1bTEgMGgyTTcgMTkuNWgybTMgMGg0bTUgMGgxbTEgMGgzbTEgMGgxbTIgMGgxbTMgMGgxbTMgMGgzbTQgMGgyTTQgMjAuNWgxbTIgMGgxbTEgMGgybTQgMGgybTEgMGg1bTIgMGgxbTEgMGgzbTMgMGgxbTEgMGgybTIgMGgxbTIgMGgxbTQgMGgyTTUgMjEuNWgxbTMgMGgxbTIgMGgybTIgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGg4bTEgMGgybTEgMGgxbTEgMGgxbTIgMGgxTTQgMjIuNWgybTQgMGgybTQgMGg1bTIgMGgxbTQgMGgybTMgMGgxbTcgMGgxbTEgMGg0bTEgMGgxTTQgMjMuNWgybTUgMGgybTUgMGgxbTEgMGgybTIgMGgxbTcgMGgxbTEgMGgxbTEgMGgybTEgMGgxbTEgMGgybTEgMGgzTTggMjQuNWg1bTEgMGgxbTEgMGgybTEgMGgxbTEgMGgxMG0xIDBoM200IDBoNm0xIDBoM000IDI1LjVoMm0yIDBoMW0zIDBoMW0xIDBoMm0xIDBoMW0xIDBoNG0xIDBoMW0zIDBoMm0xIDBoMm0xIDBoMW0yIDBoNG0zIDBoM000IDI2LjVoMm0yIDBoMW0xIDBoMW0xIDBoMm0xIDBoMW0yIDBoMW0yIDBoNG0xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMW0yIDBoMW0yIDBoMm0xIDBoMW0xIDBoNU00IDI3LjVoMm0yIDBoMW0zIDBoMW0xIDBoMW0yIDBoMW00IDBoMW0xIDBoMW0zIDBoMm0xIDBoMW0zIDBoMm0yIDBoMm0zIDBoMW0xIDBoM000IDI4LjVoMW0xIDBoN20xIDBoMW0xIDBoMm0xIDBoMW0xIDBoOG0xIDBoMW0xIDBoMW0zIDBoMW0xIDBoN20yIDBoMk02IDI5LjVoMW00IDBoNG0xIDBoMW0zIDBoM20zIDBoMm0yIDBoMm0yIDBoMW0xIDBoMm00IDBoMm0xIDBoM002IDMwLjVoMW0xIDBoMW0xIDBoMW0xIDBoMW0yIDBoMW0xIDBoNW0xIDBoMm0xIDBoMW0yIDBoM20zIDBoMW0xIDBoMW0yIDBoMW0yIDBoNE04IDMxLjVoMW00IDBoMW01IDBoNm0xIDBoNG0xIDBoMm0yIDBoMW0xIDBoM20xIDBoMm0zIDBoMW0xIDBoMU01IDMyLjVoNG0xIDBoMW0yIDBoMm0yIDBoM20xIDBoNG0yIDBoMW0xIDBoMW0xIDBoMW0yIDBoM20xIDBoMm00IDBoMm0xIDBoMU00IDMzLjVoMW0xIDBoMm0xIDBoMW0xIDBoM20yIDBoMW0xIDBoNG0yIDBoMW00IDBoMW0xIDBoNW0xIDBoMm0zIDBoM20xIDBoMW0xIDBoMU01IDM0LjVoMm0zIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW02IDBoMW0xIDBoM20yIDBoNG0xIDBoMW00IDBoNG0zIDBoMU00IDM1LjVoMW0yIDBoMW0zIDBoMW0xIDBoMm0yIDBoMW0xIDBoMW0xIDBoMm0zIDBoMm0xIDBoMm0xIDBoMm0xIDBoMW0zIDBoMW0xIDBoMW0zIDBoMm0xIDBoMU00IDM2LjVoM20yIDBoMm0xIDBoMW0yIDBoMm0xIDBoMW0yIDBoMm0xIDBoMW0xIDBoMW01IDBoMW00IDBoMW0yIDBoMW0xIDBoMm0zIDBoMk00IDM3LjVoNW0zIDBoMW01IDBoMm0xIDBoMW0xIDBoMW0xIDBoM20yIDBoMm0xIDBoMm0xIDBoOW0xIDBoMU04IDM4LjVoMW0xIDBoMW0xIDBoMm0xIDBoM20yIDBoMW0xIDBoMW0yIDBoMW0zIDBoMW0yIDBoMm0zIDBoNm0zIDBoM001IDM5LjVoNG0zIDBoNG0xIDBoMW0xIDBoMW01IDBoNG02IDBoMW0xIDBoMm0xIDBoMW0xIDBoMW0zIDBoM000IDQwLjVoMW0yIDBoMm0xIDBoMm0xIDBoMW0yIDBoMm0xIDBoMTBtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMiAwaDdNMTIgNDEuNWgxbTEgMGgybTEgMGgxbTEgMGgybTEgMGgzbTMgMGgzbTIgMGgybTEgMGgybTEgMGgybTMgMGg0TTQgNDIuNWg3bTEgMGgxbTEgMGgybTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTMgMGgxbTIgMGgxbTEgMGgxbTEgMGgybTEgMGgxbTEgMGgxbTEgMGgxTTQgNDMuNWgxbTUgMGgxbTEgMGgybTEgMGgxbTYgMGgzbTMgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTEgMGgybTMgMGg1TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTMgMGgybTEgMGgzbTIgMGg1bTYgMGg0bTEgMGg1bTMgMGgxTTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGg1bTIgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgybTIgMGgybTEgMGgybTYgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTIgMGgybTEgMGgzbTEgMGgxbTIgMGgybTEgMGgxbTIgMGgxbTIgMGgxbTMgMGgybTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxTTQgNDcuNWgxbTUgMGgxbTQgMGgybTEgMGg0bTEgMGgxbTEgMGgybTMgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTEgMGg0TTQgNDguNWg3bTEgMGgybTEgMGgybTIgMGgybTYgMGgybTkgMGg3Ii8+PC9zdmc+Cg==", "6": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MyA1MyIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDUzdjUzSDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNNCA0LjVoN20xIDBoMW0zIDBoNG00IDBoMm0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoMW01IDBoMW0xIDBoN000IDUuNWgxbTUgMGgxbTEgMGgxbTQgMGgxbTIgMGgxbTEgMGgxbTEgMGgybTEgMGgybTIgMGgxbTUgMGgxbTEgMGgxbTIgMGgxbTUgMGgxTTQgNi41aDFtMSAwaDNtMSAwaDFtMSAwaDRtMiAwaDFtMSAwaDFtNSAwaDRtMSAwaDFtNSAwaDFtMSAwaDFtMiAwaDFtMSAwaDNtMSAwaDFNNCA3LjVoMW0xIDBoM20xIDBoMW0yIDBoMW0xIDBoMm0xIDBoMW0zIDBoMm01IDBoOG0yIDBoMm0xIDBoMW0xIDBoM20xIDBoMU00IDguNWgxbTEgMGgzbTEgMGgxbTEgMGgybTEgMGgxbTEgMGgxbTEgMGgybTEgMGg3bTEgMGgxbTMgMGgybTIgMGgzbTEgMGgxbTEgMGgzbTEgMGgxTTQgOS41aDFtNSAwaDFtNCAwaDJtMyAwaDFtMyAwaDFtMyAwaDJtMSAwaDFtMSAwaDFtMSAwaDJtNSAwaDFtNSAwaDFNNCAxMC41aDdtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDdNMTQgMTEuNWgybTEgMGgybTUgMGgxbTMgMGgybTIgMGgxbTIgMGgxbTIgMGgzTTQgMTIuNWgxbTIgMGg3bTEgMGgxbTIgMGgybTEgMGgxbTEgMGg3bTIgMGgzbTYgMGgxbTIgMGgxbTEgMGgzTTQgMTMuNWgxbTEgMGg0bTMgMGgybTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGg1bTEgMGgzbTEgMGg1bTEgMGgybTMgMGgxTTQgMTQuNWgxbTEgMGgxbTIgMGgybTIgMGgzbTEgMGgybTMgMGgzbTIgMGgzbTMgMGgxbTIgMGgzbTIgMGgxbTEgMGgxbTEgMGg0TTQgMTUuNWgxbTIgMGgxbTQgMGgybTMgMGgybTEgMGgxbTQgMGgxbTIgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTUgMGgxTTUgMTYuNWgxbTEgMGgxbTIgMGgxbTYgMGgzbTIgMGgxbTEgMGgxbTIgMGgybTQgMGgxbTIgMGgybTQgMGgxbTEgMGgybTEgMGgxTTQgMTcuNWgxbTEgMGg0bTEgMGgxbTEgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTIgMGg4bTEgMGg0bTEgMGgxbTEgMGgybTEgMGgybTIgMGgzTTUgMTguNWgybTEgMGgzbTcgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGg0bTMgMGgybTEgMGgxbTEgMGg0bTIgMGgzTTcgMTkuNWgxbTEgMGgxbTEgMGg1bTUgMGgxbTEgMGgzbTIgMGgxbTEgMGgxbTMgMGgxbTMgMGgzbTQgMGgybTEgMGgxTTQgMjAuNWgybTMgMGgybTQgMGgzbTIgMGgzbTEgMGgybTEgMGgzbTMgMGgxbTEgMGgybTIgMGgxbTIgMGgxbTQgMGgyTTQgMjEuNWgxbTIgMGgxbTEgMGgxbTMgMGgxbTIgMGgxbTIgMGgzbTMgMGgxbTEgMGgxbTEgMGgxbTEgMGg4bTEgMGgybTEgMGgxbTQgMGgxTTUgMjIuNWgybTEgMGgxbTEgMGg1bTEgMGgxbTIgMGgzbTEgMGgxbTQgMGgybTMgMGgxbTcgMGgxbTEgMGgzbTIgMGgxTTExIDIzLjVoMW0xIDBoMm0yIDBoMW02IDBoMW03IDBoMW0xIDBoMm0xIDBoM20xIDBoMm0xIDBoM001IDI0LjVoMW0xIDBoNm0xIDBoMm01IDBoMTBtMSAwaDNtMyAwaDdtMiAwaDJNNCAyNS41aDFtMiAwaDJtMyAwaDNtMiAwaDJtNSAwaDFtMyAwaDJtMSAwaDJtMSAwaDVtMSAwaDFtMyAwaDNNNCAyNi41aDVtMSAwaDFtMSAwaDFtMSAwaDJtMiAwaDdtMSAwaDFtMSAwaDFtMSAwaDFtMiAwaDFtMSAwaDRtMSAwaDFtMSAwaDFtMSAwaDVNNCAyNy41aDVtMyAwaDRtMSAwaDFtNCAwaDFtMSAwaDFtMyAwaDJtMSAwaDFtMyAwaDJtMiAwaDJtMyAwaDFtMSAwaDNNNCAyOC41aDFtMSAwaDltMiAwaDFtMSAwaDFtMSAwaDhtMSAwaDFtMSAwaDFtMyAwaDFtMSAwaDFtMSAwaDVtMiAwaDJNNiAyOS41aDFtNiAwaDFtMiAwaDFtMyAwaDNtMyAwaDJtMiAwaDJtMiAwaDFtMSAwaDJtNSAwaDFtMSAwaDNNNiAzMC41aDFtMSAwaDFtMSAwaDFtMSAwaDFtMyAwaDVtMSAwaDNtMSAwaDFtMiAwaDNtMyAwaDFtMSAwaDFtMiAwaDFtMiAwaDRNNCAzMS41aDFtMyAwaDFtMiAwaDNtMSAwaDJtMiAwaDJtMiAwaDJtMSAwaDRtMSAwaDVtMSAwaDNtMSAwaDJtMyAwaDFtMSAwaDFNNSAzMi41aDJtMSAwaDNtMSAwaDFtMiAwaDJtMSAwaDFtMSAwaDJtMSAwaDJtMiAwaDFtMSAwaDFtMSAwaDFtMSAwaDRtMSAwaDJtNCAwaDJtMSAwaDJNNCAzMy41aDFtMiAwaDJtMiAwaDJtMSAwaDFtMSAwaDFtMSAwaDJtMSAwaDFtMiAwaDFtNCAwaDFtMSAwaDVtMSAwaDJtMyAwaDNtMSAwaDNNNCAzNC41aDEwbTIgMGgxbTEgMGgzbTMgMGgybTEgMGgybTIgMGg0bTEgMGgxbTQgMGg0bTMgMGgxTTUgMzUuNWgxbTEgMGgzbTEgMGg2bTEgMGgxbTIgMGgybTIgMGgxbTEgMGgxbTEgMGgybTEgMGgybTEgMGgxbTMgMGgxbTEgMGgxbTMgMGgzTTQgMzYuNWg1bTEgMGgxbTEgMGgxbTIgMGg4bTEgMGgxbTEgMGgxbTUgMGgxbTQgMGgxbTIgMGgxbTEgMGgybTMgMGgxTTUgMzcuNWgzbTEgMGgxbTIgMGgxbTQgMGgxbTEgMGgxbTEgMGgxbTEgMGgybTIgMGgxbTIgMGgybTEgMGgybTEgMGg3bTEgMGgxbTEgMGgxTTggMzguNWgxbTEgMGgxbTEgMGgybTEgMGg0bTIgMGg1bTEgMGgxbTEgMGgxbTIgMGgybTMgMGg4bTEgMGgzTTUgMzkuNWg0bTMgMGgybTEgMGgxbTMgMGgxMG03IDBoM20xIDBoMW0xIDBoMW0xIDBoMW0xIDBoM000IDQwLjVoMW0yIDBoMm0xIDBoM20xIDBoMW0yIDBoNW0xIDBoNm0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMTBNMTIgNDEuNWgxbTIgMGg3bTEgMGgybTMgMGgzbTIgMGgzbTMgMGgybTMgMGg0TTQgNDIuNWg3bTEgMGgxbTEgMGgxbTEgMGgxbTEgMGg0bTIgMGgxbTEgMGgxbTEgMGgxbTMgMGgxbTYgMGgybTEgMGgxbTEgMGgxbTEgMGgxTTQgNDMuNWgxbTUgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTQgMGg0bTMgMGgxbTEgMGgxbTIgMGgxbTMgMGgxbTEgMGgybTMgMGg1TTQgNDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGg0bTEgMGgybTEgMGgxbTEgMGg1bTYgMGg0bTEgMGg1bTMgMGgxTTQgNDUuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTIgMGgxbTEgMGgxbTIgMGgxbTEgMGgybTIgMGgybTIgMGgxbTUgMGgxTTQgNDYuNWgxbTEgMGgzbTEgMGgxbTMgMGgxbTEgMGgybTIgMGg1bTEgMGgxbTIgMGgxbTIgMGgxbTMgMGgybTEgMGgybTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgxTTQgNDcuNWgxbTUgMGgxbTIgMGgxbTEgMGg3bTEgMGgxbTEgMGgybTMgMGgxbTIgMGgxbTEgMGgxbTEgMGgxbTEgMGgxbTEgMGgzbTEgMGg0TTQgNDguNWg3bTEgMGgybTEgMGgxbTIgMGgybTIgMGgxbTQgMGgybTkgMGgybTEgMGg0Ii8+PC9zdmc+Cg=="};
  var KEY = 'kawache-demo-v1';
  var realFetch = window.fetch.bind(window);
  var seedPromise;
  var OFFSETS = {1: 6, 2: 14, 3: 33, 4: 75, 5: 110, 6: 2};

  function stamp(minAgo) {
    return new Date(Date.now() - minAgo * 60000).toISOString().slice(0, 19).replace('T', ' ');
  }
  function rid() {
    var a = new Uint8Array(18); crypto.getRandomValues(a);
    return btoa(String.fromCharCode.apply(null, a)).replace(/\+/g, '-').replace(/\//g, '_').slice(0, 24);
  }
  function loadSeed() {
    return seedPromise || (seedPromise = Promise.all([
      realFetch(BASE + '/demo-data/staff.json').then(function (r) { return r.json(); }),
      Promise.resolve(null)
    ]).then(function (v) { return { staff: v[0] }; }));
  }
  function buildInitial(seed) {
    var s = seed.staff;
    var orders = s.orders.map(function (o) {
      var minutes = OFFSETS[o.id] || 30;
      var o2 = JSON.parse(JSON.stringify(o));
      o2.created = stamp(minutes);
      o2.token = rid();
      o2.events = [{ status: 'received', time: o2.created }];
      var flow = o2.channel === 'delivery' ? ['received', 'preparing', 'ready', 'dispatch', 'delivered'] : ['received', 'preparing', 'ready', 'delivered'];
      var idx = flow.indexOf(o2.status);
      for (var i = 1; i <= idx; i++) o2.events.push({ status: flow[i], time: stamp(Math.max(0, minutes - i * 4)) });
      return o2;
    });
    var receipts = s.receipts.map(function (r) { var o = orders.find(function (x) { return x.id === r.order_id; }); return Object.assign({}, r, { created: o ? o.created : stamp(10) }); });
    var expenses = s.expenses.map(function (e, i) { return Object.assign({}, e, { created: stamp(200 + i * 30) }); });
    return { orders: orders, receipts: receipts, expenses: expenses, tables: s.tables, products: s.products, unit: s.unit, banners: [], session: false };
  }
  function load() {
    return loadSeed().then(function (seed) {
      var st;
      try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { st = null; }
      if (!st) { st = buildInitial(seed); save(st); }
      return st;
    });
  }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function fail(message, status) { var e = new Error(message); e.status = status || 400; throw e; }
  function json(body, status) {
    return new Response(JSON.stringify(body), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  }
  function clean(v, max) { return typeof v === 'string' ? v.trim().slice(0, max || 200) : ''; }
  function required(v, label, max) { var t = clean(v, max); if (!t) fail('Preencha ' + label + '.'); return t; }
  function publicOrder(st, o) {
    var t = o.table_id ? st.tables.find(function (x) { return x.id === o.table_id; }) : null;
    return { id: o.id, status: o.status, total: o.total, fee: o.fee, channel: o.channel, customer: o.customer, unit: st.unit.name,
      table: t ? t.label : null, created: o.created, items: o.items, events: o.events };
  }
  function createOrder(st, input, staff) {
    var channel = staff ? (input.channel || 'waiter') : input.channel;
    if ((staff ? ['waiter', 'counter', 'delivery'] : ['table', 'delivery']).indexOf(channel) < 0) fail('Canal inválido.');
    var table = null;
    if (channel === 'table') table = st.tables.find(function (t) { return t.token === clean(input.tableToken, 100) && t.active; });
    if (channel === 'waiter') table = st.tables.find(function (t) { return t.id === Number(input.tableId) && t.active; });
    if (channel !== 'delivery' && channel !== 'counter' && !table) fail('Mesa indisponível.');
    var customer = channel === 'counter' ? (clean(input.customer, 80) || 'Balcão') : required(input.customer, 'o nome', 80);
    var address = channel === 'delivery' ? required(input.address, 'o endereço', 300) : '';
    var phone = staff && channel !== 'delivery' ? clean(input.phone, 35) : required(input.phone, 'o telefone', 35);
    var digits = phone.replace(/\D/g, '');
    if (phone && !/^(?:\d{10,11}|55\d{10,11})$/.test(digits)) fail('Informe um telefone com DDD.');
    if (!Array.isArray(input.items) || !input.items.length) fail('Selecione os itens.');
    var fee = channel === 'delivery' ? st.unit.fee : 0, total = fee, items = [];
    input.items.forEach(function (line) {
      var p = st.products.find(function (x) { return x.id === Number(line.id); });
      if (!p || !(channel === 'delivery' ? p.delivery : p.salon)) fail('Um dos itens está indisponível ou duplicado.');
      var q = Number(line.quantity);
      if (!(q >= 1 && q <= 30)) fail('Valor numérico inválido.');
      items.push({ name: p.name, price: p.price, quantity: q, image: p.image });
      total += p.price * q;
    });
    if (channel === 'delivery' && total - fee < 2000) fail('Pedido mínimo de R$ 20,00 em produtos para delivery.');
    var id = st.orders.reduce(function (m, o) { return Math.max(m, o.id); }, 0) + 1;
    var now = stamp(0);
    var order = { id: id, table_id: table ? table.id : null, channel: channel, customer: customer, address: address, phone: phone,
      notes: clean(input.notes, 500), total: total, fee: fee, status: 'received', created: now,
      table_label: table ? table.label : null, payment_preference: clean(input.paymentPreference, 20), items: items,
      token: rid(), events: [{ status: 'received', time: now }] };
    st.orders.unshift(order);
    if (staff && input.payment) st.receipts.unshift({ order_id: id, method: input.payment, amount: total, created: now });
    var res = publicOrder(st, order); res.trackingToken = order.token; return res;
  }
  function stats(st) {
    var m = {};
    st.orders.forEach(function (o) { o.items.forEach(function (i) { var r = m[i.name] || (m[i.name] = { product: i.name, name: i.name, quantity: 0, value: 0 }); r.quantity += i.quantity; r.value += i.quantity * i.price; }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.quantity - a.quantity; });
  }
  function staffView(st) {
    return { unit: st.unit, tables: st.tables, orders: st.orders.slice().sort(function (a, b) { return b.id - a.id; }), stats: stats(st),
      products: st.products, catalog: st.products, manager: false, banners: st.banners, receipts: st.receipts, expenses: st.expenses };
  }
  function menuView(st, q) {
    var mode = q.get('mode') === 'delivery' ? 'delivery' : 'salon', table = null;
    var mesa = q.get('mesa');
    if (mesa) { table = st.tables.find(function (t) { return t.token === mesa && t.active; }); if (!table) fail('Mesa indisponível.', 404); mode = 'salon'; }
    return { unit: st.unit, table: table ? { label: table.label } : null, demo: false, banners: st.banners,
      products: st.products.filter(function (p) { return mode === 'delivery' ? p.delivery : p.salon; }) };
  }
  function handle(path, query, method, body, headers) {
    return load().then(function (st) {
      var q = new URLSearchParams(query || ''), post = method === 'POST';
      if (path === 'units') return { units: [st.unit] };
      if (path === 'session-info') return { demoAccess: true };
      if (path === 'menu') return menuView(st, q);
      if (path === 'orders' && post) { var r = createOrder(st, body, false); save(st); return r; }
      if (path === 'order-status') {
        var m = /^Bearer (\S+)$/.exec(headers.Authorization || ''); var o = m && st.orders.find(function (x) { return x.token === m[1]; });
        if (!o) fail('Pedido não encontrado.', 404);
        return publicOrder(st, o);
      }
      if (path === 'login' && post) {
        if (body && body.demo === true) { st.session = true; save(st); return { ok: true }; }
        fail('Nesta demonstração, use o botão "Entrar na demonstração".', 401);
      }
      if (path === 'logout' && post) { st.session = false; save(st); return { ok: true }; }
      if (path.indexOf('staff') !== 0) fail('Página não encontrada.', 404);
      if (!st.session) fail('Acesso restrito à equipe.', 401);
      var sub = path.replace(/^staff\/?/, '');
      if (!sub) return staffView(st);
      if (!post) fail('Página não encontrada.', 404);
      if (sub === 'order') { var r2 = createOrder(st, body, true); save(st); return r2; }
      if (sub === 'status') {
        var ord = st.orders.find(function (x) { return x.id === Number(body.id); }); if (!ord) fail('Pedido não encontrado.', 404);
        var flow = ord.channel === 'delivery' ? ['received', 'preparing', 'ready', 'dispatch', 'delivered'] : ['received', 'preparing', 'ready', 'delivered'];
        var i = flow.indexOf(ord.status), cancelling = body.status === 'cancelled' && i >= 0 && ord.status !== 'delivered';
        if (cancelling && st.receipts.some(function (x) { return x.order_id === ord.id; })) fail('Pedido com pagamento registrado. Confira o recebimento antes de cancelar.', 409);
        var next = cancelling ? 'cancelled' : (i >= 0 ? flow[i + 1] : undefined);
        if (!next || next !== body.status) fail('O pedido já mudou de etapa.', 409);
        ord.status = next; ord.events.push({ status: next, time: stamp(0) }); save(st); return { ok: true };
      }
      if (sub === 'payment') {
        var po = st.orders.find(function (x) { return x.id === Number(body.id); });
        if (!po || po.status === 'cancelled') fail('Pedido indisponível.', 404);
        if (['pix', 'dinheiro', 'debito', 'credito'].indexOf(body.method) < 0) fail('Selecione uma forma de pagamento.');
        if (st.receipts.some(function (x) { return x.order_id === po.id; })) fail('O pagamento já foi registrado.', 409);
        st.receipts.unshift({ order_id: po.id, method: body.method, amount: po.total, created: stamp(0) }); save(st); return { ok: true };
      }
      if (sub === 'expense') {
        var amt = Number(body.amount); if (!(amt >= 1)) fail('Valor numérico inválido.');
        st.expenses.unshift({ id: Date.now(), unit: 1, description: required(body.description, 'a descrição', 160), amount: amt, created: stamp(0) }); save(st); return { ok: true };
      }
      if (sub === 'table') {
        var label = required(body.label, 'o número ou nome da mesa', 35), t = st.tables.find(function (x) { return x.label === label; });
        if (t) t.active = body.active === false ? 0 : 1;
        else st.tables.push({ id: st.tables.reduce(function (m, x) { return Math.max(m, x.id); }, 0) + 1, unit: 1, label: label, token: rid(), active: body.active === false ? 0 : 1 });
        save(st); return { ok: true };
      }
      if (sub === 'product') {
        var price = Number(body.price); if (!(price >= 1)) fail('Valor numérico inválido.');
        var p = body.id ? st.products.find(function (x) { return x.id === Number(body.id); }) : null;
        if (body.id && !p) fail('Produto não encontrado nesta unidade.', 404);
        var vals = { name: required(body.name, 'o nome do item', 90), category: required(body.category, 'a categoria', 60), description: clean(body.description, 350),
          price: price, salon: body.salon ? 1 : 0, delivery: body.delivery ? 1 : 0 };
        if (!p) { p = { id: st.products.reduce(function (m, x) { return Math.max(m, x.id); }, 0) + 1, image: '' }; st.products.push(p); }
        Object.assign(p, vals);
        if (body.photo) p.image = body.photo; else if (body.removePhoto === true) p.image = '';
        save(st); return { ok: true };
      }
      if (sub === 'unit') {
        if (!(body.salon || body.delivery)) fail('Selecione pelo menos um canal.');
        Object.assign(st.unit, { name: required(body.name, 'o nome da unidade', 80), address: clean(body.address, 240), hours: clean(body.hours, 120),
          salon: body.salon ? 1 : 0, delivery: body.delivery ? 1 : 0, fee: Number(body.fee) || 0 }); save(st); return { ok: true };
      }
      if (sub === 'banner') fail('Banners não ficam disponíveis na demonstração.');
      fail('Página não encontrada.', 404);
    });
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('/api/') !== 0) return realFetch(input, init);
    var u = new URL(url, location.origin);
    var path = u.pathname.replace(/^\/api\//, '');
    var method = (init && init.method) || 'GET';
    var body = init && init.body ? JSON.parse(init.body) : {};
    var headers = (init && init.headers) || {};
    return handle(path, u.search, method, body, headers).then(function (r) { return json(r); }, function (e) {
      return json({ error: e.message }, e.status || 500);
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('div');
    bar.className = 'demo-bar';
    bar.innerHTML = '<b>Demonstração</b> · dados fictícios, pedidos só simulados neste aparelho <button type="button" id="demo-reset">Reiniciar demo</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById('demo-reset').addEventListener('click', function () {
      try { localStorage.removeItem(KEY); sessionStorage.clear(); } catch (e) {}
      location.href = BASE + '/';
    });
  });
})();
