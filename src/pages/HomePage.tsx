import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className='container mx-auto px-4 py-8'>
      <section className='text-center mb-12'>
        <h2 className='text-4xl font-extrabold text-gray-900 mb-4'>{t("welcome")}</h2>
        <p className='text-lg text-gray-600'>{t("welcome_subtitle")}</p>
      </section>

      <section id='about' className='bg-white p-8 rounded-lg shadow-lg mb-8'>
        <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("about_us")}</h3>
        <p className='text-gray-700 mb-6'>{t("about_us_description")}</p>

        <div className='grid md:grid-cols-2 gap-8'>
          <div>
            <h4 className='text-xl font-semibold text-gray-800 mb-2'>
              {t("seamless_integration")}
            </h4>
            <p className='text-gray-700'>{t("seamless_integration_description")}</p>
          </div>
          <div>
            <h4 className='text-xl font-semibold text-gray-800 mb-2'>{t("process_audit")}</h4>
            <p className='text-gray-700'>{t("process_audit_description")}</p>
          </div>
          <div>
            <h4 className='text-xl font-semibold text-gray-800 mb-2'>
              {t("result_first_approach")}
            </h4>
            <p className='text-gray-700'>{t("result_first_approach_description")}</p>
          </div>
        </div>
      </section>

      <section className='bg-white p-8 rounded-lg shadow-lg mb-8'>
        <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("key_highlights")}</h3>
        <ul className='list-disc list-inside text-gray-700 space-y-2'>
          <li>
            <span className='font-semibold'>{t("specialization")}:</span>{" "}
            {t("specialization_description")}
          </li>
          <li>
            <span className='font-semibold'>{t("efficiency")}:</span> {t("efficiency_description")}
          </li>
          <li>
            <span className='font-semibold'>{t("scalability")}:</span>{" "}
            {t("scalability_description")}
          </li>
          <li>
            <span className='font-semibold'>{t("low_risk")}:</span> {t("low_risk_description")}
          </li>
        </ul>
      </section>

      <section id='contacts' className='bg-white p-8 rounded-lg shadow-lg'>
        <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("contact_us")}</h3>
        <p className='text-gray-700'>
          <span>{t("telegram")}: </span>
          <a
            className='text-blue-500 hover:text-blue-700'
            href='http://t.me/OGsuppo'
            target='_blank'
          >
            @OGsuppo
          </a>
        </p>
      </section>
    </div>
  );
}
