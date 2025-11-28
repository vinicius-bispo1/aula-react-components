import S from "./header.module.scss";

export default function header() {
  return (
    <header className={S.header}>
      <img src="https://cdn.worldvectorlogo.com/logos/react-1.svg" alt="" />
      <ul id={S.boxNav}>
        <li>Home</li>
        <li>Sobre</li>
        <li>Contato</li>
      </ul>
    </header>
  );
}
