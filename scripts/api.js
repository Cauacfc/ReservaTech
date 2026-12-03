// Inicia a API do ReservaTech (Spring Boot) de forma igual em Windows, Mac e Linux.
//
//   node scripts/api.js h2      -> banco H2 em memória (não precisa de MySQL)
//   node scripts/api.js mysql   -> banco MySQL (usa DB_USER, DB_PASSWORD... se definidos)
//   node scripts/api.js test    -> executa os testes da API
//
// Normalmente você não chama este arquivo direto: use "npm start", "npm run api" etc.

const { spawn, spawnSync } = require("child_process");
const path = require("path");

const isWindows = process.platform === "win32";
const apiDir = path.join(__dirname, "..", "reservatech-api");
const modo = process.argv[2] || "h2";

const COMANDOS = {
  h2: ["spring-boot:run", "-Dspring-boot.run.profiles=h2"],
  mysql: ["spring-boot:run"],
  test: ["test"],
};

if (!COMANDOS[modo]) {
  console.error(`Modo desconhecido: "${modo}". Use h2, mysql ou test.`);
  process.exit(1);
}

// 1) O Java precisa estar instalado e ser a versão 17 ou superior.
function versaoDoJava() {
  const resultado = spawnSync("java", ["-version"], { encoding: "utf8", shell: isWindows });
  if (resultado.error || resultado.status !== 0) return null;
  const texto = `${resultado.stderr || ""}${resultado.stdout || ""}`;
  const encontrada = /version "(\d+)(?:\.(\d+))?/.exec(texto);
  if (!encontrada) return null;
  // Java 8 aparece como "1.8", os demais como "17", "21"...
  return encontrada[1] === "1" ? Number(encontrada[2]) : Number(encontrada[1]);
}

const java = versaoDoJava();

if (java === null) {
  console.error(`
[ReservaTech] Não encontrei o Java neste computador.
Instale o JDK 17 (ou 21) pelo Temurin em https://adoptium.net, marcando as opções
"Set JAVA_HOME variable" e "Add to PATH". Depois feche este terminal, abra um novo
e rode o comando de novo.
`);
  process.exit(1);
}

if (java < 17) {
  console.error(`
[ReservaTech] O Java encontrado é a versão ${java}, e o projeto precisa do 17 ou superior.
Instale o JDK 17 (ou 21) em https://adoptium.net, abra um terminal novo e rode de novo.
`);
  process.exit(1);
}

// 2) Dispara o Maven Wrapper que acompanha o projeto (ele baixa o Maven sozinho na primeira vez).
const rotulos = {
  h2: "com o banco H2 em memória (sem MySQL)",
  mysql: "com o banco MySQL",
  test: "os testes",
};
console.log(`[ReservaTech] Java ${java} encontrado. Iniciando a API ${rotulos[modo]}...`);
console.log("[ReservaTech] Na primeira vez o Maven baixa as dependências e pode levar alguns minutos.");

const comando = isWindows ? "mvnw.cmd" : "sh";
const argumentos = isWindows ? COMANDOS[modo] : ["./mvnw", ...COMANDOS[modo]];

const processo = spawn(comando, argumentos, {
  cwd: apiDir,
  stdio: "inherit",
  shell: isWindows,
});

processo.on("error", (erro) => {
  console.error(`[ReservaTech] Não consegui iniciar o Maven: ${erro.message}`);
  process.exit(1);
});

processo.on("exit", (codigo) => process.exit(codigo ?? 0));
