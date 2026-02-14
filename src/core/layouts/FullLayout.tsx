import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function FullLayout() {
  const { t, i18n } = useTranslation();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangDropdownOpen(false);
    window.location.href = `/${lng}`;
  };

  const LangButton = (langKey: string, langName: string) => (
    <li key={langKey}>
      <button
        onClick={() => changeLanguage(langKey)}
        className='block w-fit px-4 py-2 text-left text-gray-800 hover:bg-gray-100'
      >
        {langName}
      </button>
    </li>
  );

  return (
    <div className='bg-gray-100 min-h-screen flex flex-col'>
      <header className='bg-white shadow-md z-50'>
        <div className='container mx-auto px-4 py-6 flex items-center justify-between'>
          <div className='flex items-center space-x-4'>
            <img className='h-12 w-12' src='/favicon.png' alt='Magic Tools Logo' />
            <h1 className='text-3xl font-bold text-gray-800'>
              <a href='/'>{t("page_title")}</a>
            </h1>
          </div>
          <nav className='flex flex-wrap justify-end items-center space-x-4 text-nowrap'>
            <div className='flex flex-wrap justify-end  m-2'>
              <a
                href='#about'
                className='rounded-lg bg-blue-500 px-4 py-2 m-2 text-white transition-colors hover:bg-blue-600'
              >
                {t("nav_about_us")}
              </a>
              <a
                href='#contacts'
                className='rounded-lg bg-blue-500 px-4 py-2 m-2 text-white transition-colors hover:bg-blue-600'
              >
                {t("label_contact")}
              </a>
            </div>
            <div className='relative m-2'>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className='flex items-center space-x-2 rounded-lg bg-gray-200 px-4 py-2 text-gray-600 transition-colors hover:bg-gray-300'
              >
                <span>{i18n.language.toUpperCase()}</span>
                <svg
                  className={`h-4 w-4 transform transition-transform ${
                    langDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M19 9l-7 7-7-7'
                  ></path>
                </svg>
              </button>
              {langDropdownOpen && (
                <div className='absolute right-0 mt-2 w-fit rounded-md bg-white shadow-lg'>
                  <ul className='py-1 justify-items-center'>
                    {LangButton("en", "English")}
                    {LangButton("es", "Español")}
                    {LangButton("ua", "Українська")}
                    {LangButton("ru", "Русский")}
                  </ul>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className='relative'>
        <img src='/bg.svg' className='bg-center w-full h-full absolute' alt='background image' />
        <div className='transform-3d'>
          <Outlet />
        </div>
      </main>

      <footer className='bg-white mt-auto'>
        <div className='container mx-auto px-4 py-6 text-center text-gray-600'>
          <p>{t("footer_copyright")}</p>
        </div>
      </footer>
    </div>
  );
}
