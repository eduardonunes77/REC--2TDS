const nome = "Vila da Fantasia";
const tipos = "Hamburgueria e o Drive-thru";
const endereco = "Portão - Curitiba";
const horario = "17:00 até 01:00";
const diasDaSemana = "Domingo e de terça a quinta";
const destaqueDaSemana = "Cheese Burger, Cachorro quente e X-Bacon";

let CheeseBurger = 23.80;
let Xbacon = 24.40;
let DescontoPrimeiroPedidido = 8.00
let soma = CheeseBurger + Xbacon - DescontoPrimeiroPedidido;
let totalFinal = "O TOTAL DO SEU PEDIDO foi " + soma + " REAIS";
let pago = "SEU PAGAMENTO FOI REALIZADO. SEU PEDIDDO ESTÁ SENDO FEITO.";

let pagamento = totalFinal + pago;


let lista = ["Cheese Burger, Cachorro quente, X-Bacon + 20 itens"]

console.log("=== ETIQUETA SUPABASE ===")
console.log(`${nome} está se tornando muito famoso pelo seus tipos de atendimento como a ${tipos}, ele fica no ${endereco} e abre sempre as ${horario} da manhã nos dias de ${diasDaSemana}, os destaques que ele tem nessa semana são os ${destaqueDaSemana}.`);
if (DescontoPrimeiroPedidido = true) {
    console.log("OK, DESCONTO LIBERADO.")
} else {
    console.log("ESTA PEÇA NÃO PUSSUI DESCONTO.")
}

console.log(`${totalFinal}`);

if (pagamento = true) {
    console.log("PAGAMENTO CONCLUÍDO, SEU PEDIDDO ESTÁ SENDO FEITO.")
} else {
    console.log("SEU PEDIDDO NÃO FOI REALIZADO POR CAUSA DO PAGAMENTO.")
}
