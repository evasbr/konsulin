import userData from "./dummy-data";

let digitalizeLevel = "";
switch (userData.business.isDigitalize) {
  case "none":
    digitalizeLevel = "adalah tidak pernah digitaliasi sama sekali";
    break;
  case "self-promote-social-media":
    digitalizeLevel =
      "adalah menggunakan digitalisasi yang saya jalankan secara pribadi dan tidak memiliki tenaga ahli yang membantu.";
    break;
  case "with-employees-social-media":
    digitalizeLevel =
      "adalah menggunakan digitalisasi dengan bantuan tenaga khusus untuk mengatur digitalisasi, terutama pada penggunaan sosial media";
    break;
  case "big-promotion":
    digitalizeLevel =
      "adalah sudah menerapkan digitalisasi di jangkauan menengah hingga besar dengan beberapa tenaga ahli dan promosi digital yang cukup besar";
    break;
  default:
    digitalizeLevel = "adalah tidak pernah digitaliasi sama sekali";
}

let products = "Adapun produk produk yang saya miliki misalnya ";

products +=
  userData.product
    .map((data, index) => {
      return `${index + 1}. ${data.name} (${data.type}) - ${
        data.description
      }, seharga Rp${data.price.toLocaleString("id-ID")}`;
    })
    .join("; ") + ".";

const introPrompt = `
    Halo saya adalah ${userData.user.fullname}. Saya memiliki bisnis bernama ${userData.business.name} yang dapat digambarkan atau bekerja dengan cara ${userData.business.description}. Bisnis ini terletak di ${userData.business.address} dan dapat dikategorikan sebagai bisnis ${userData.business.category}. Untuk sekarang, tingkat digitalisasi yang saya pernah lakukan ${digitalizeLevel}. ${products}.
`.trim();
export default introPrompt;
