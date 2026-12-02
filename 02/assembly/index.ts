const sequence = String.UTF8.encode("vroryryvooyvvvgovvvvvvyroyvvgvggrggrvyvrgyovygogygorvgyvgoyvgoyovogvoovvoorogvvgooyyvvovooryoovooyvyyorvoovoogooovygvvvgoroooorgrvogggoyoyrvyggorvryvyyrvvyrrrygvorvrryygggygygyvgyvygygogrgooyvgyvgyrrovoogyggggoovoggogvrvvrrgyyorrogvgyvvvvrogovoygogorryyooryyvyvyyoggvrooyrgvorvorvvvogoovvovgyvrvyyggyvovggrvyrorryyorovogyogooorogoorgrvvoyryryyvoryvvryyyrygyvgvyyrovggvvryvvyvgvygyvyggroygogorovrvovgrvroovvgrvrvyoyggvyroorrvorogyvggvgogvvgyvryvvvyvovoooyyoyggvoryvyvvrvygvvvgrvvvygryyyoyrvoorrryygyyvvryvgovgrorvgyyvogrgyogoyovgvgvrrroggvvvgggvyryvgvygvrgvoooooovovrrvygvyyvrvvvvgovgrvrgovovvvvvryyvygrrygygryyrvvovrorvvvovogrovrggvygvvoyrrvvyovyoyvrvrvovroyyggrgoyrvyvgorvvyvvyvooygvyovoygyrvrgvvorrovrvrvyggryrvovgoogogyoyrvyyovgyrrvogygyygovrrvgvorrvroyoyrvyvroyrogrggvovyvovovgggvrgvvvgyoyovrorvgyygygvvvogygvyrggvvryvryyogvgoryyoggvgvovggyorryyoygvvryorogoyvoyvgvovyvvoogrgvyrgovvyogrvoovgygyryggrggvryryyrvygvrrggrgyyryvggovgvyoroorrrorvvvvvvrvyvgygvgyogoovyvvogoovogvvvroroyoggvorvogvyoogvrvvoovrvggrvroyyvygrovorvvvrgovvygvryovgvovyv");

// r = 114
// o = 111
// y = 121
// g = 103
// b = 98
// i = 105
// v = 118
//
// min = 98
// max = 121
// diff = 23
const lut = memory.data<u8>([
	4,   99, 100,
	101, 102, 3,   104, 5,
	106, 107, 108, 109, 110,
	1,   112, 113, 0,   115,
	116, 117, 5,   119, 120,
	2
]);

let dist = 0;
let pos = 0;
let color = 0; // start on red
const counts = new StaticArray<i32>(6); // how many of each color

while (pos < sequence.byteLength) {
	const instruction = load<u8>(changetype<usize>(sequence) + pos);
	const next = <i32>load<u8>(lut + (instruction - 98));
	let step = next - color;
	if (step <= 0) step += 6;
	dist += step;
	color = next;
	counts[next]++;
	pos++;
}

console.log(dist.toString());

let dist2 = 0;
color = 0; // start on red

for (let i = 0; i < 6; i++) {
	const next = (6 - i) % 6;
	const count = counts[next];
	if (count == 0) continue;
	let step = next - color;
	if (step <= 0) step += 6;
	dist2 += step + (count - 1) * 6;
	color = next;
}

console.log(dist2.toString());
