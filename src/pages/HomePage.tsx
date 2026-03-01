import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

export default function HomePage() {
  const websiteUrl = import.meta.env.VITE_WEBSITE_URL || "https://your-domain.com";
  const { lang } = useParams();

  const { t } = useTranslation();
  useEffect(() => {
    document.title = t("page_title");
  }, [t]);

  return (
    <>
      {/* SEO */}
      <title>{t("page_title")}</title>
      <meta name='description' content={t("seo.description")} />

      {/* Self-referencing canonical */}
      <link rel='canonical' href={`${websiteUrl}/${lang ?? ""}`} />

      {/* Content */}
      <div className='container mx-auto px-4 py-8'>
        <section className='w-fit mx-auto text-center mb-12 bg-gray-100'>
          <h2 className='text-4xl font-extrabold text-gray-900 mb-4'>{t("hero_title")}</h2>
          <p className='text-lg text-gray-600'>{t("hero_subtitle")}</p>
        </section>

        <section id='about' className='bg-white p-8 rounded-lg shadow-lg mb-8'>
          <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("nav_about_us")}</h3>
          <p className='text-gray-700 text-lg mb-6'>{t("company_bio")}</p>

          <div className='grid md:grid-cols-2 gap-8'>
            <div className='bg-slate-50 border-2 border-gray-300 rounded-2xl overflow-hidden p-4'>
              <img className='mx-auto mb-4 rounded-xs' src="/HomeAndOfficePickup.webp" alt="" />
              <h4 className='text-xl font-semibold text-gray-800 mb-2'>{t("service_pickup")}</h4>
              <p className='text-gray-700'>{t("service_pickup_details")}</p>
            </div>
            <div className='bg-slate-50 border-2 border-gray-300 rounded-2xl overflow-hidden p-4'>
              <img className='mx-auto mb-4 rounded-xs' src="/OnSiteProfessionalCleaning.webp" alt="" />
              <h4 className='text-xl font-semibold text-gray-800 mb-2'>{t("service_on_site")}</h4>
              <p className='text-gray-700'>{t("service_on_site_details")}</p>
            </div>
            <div className='bg-slate-50 border-2 border-gray-300 rounded-2xl overflow-hidden p-4'>
              <img className='mx-auto mb-4 rounded-xs' src="/ExpertFabricDiagnostic.webp" alt="" />
              <h4 className='text-xl font-semibold text-gray-800 mb-2'>
                {t("feature_diagnostic")}
              </h4>
              <p className='text-gray-700'>{t("feature_diagnostic_details")}</p>
            </div>
            <div className='bg-slate-50 border-2 border-gray-300 rounded-2xl overflow-hidden p-4'>
              <img className='mx-auto mb-4 rounded-xs' src="/SatisfactionGuaranteed.webp" alt="" />
              <h4 className='text-xl font-semibold text-gray-800 mb-2'>{t("brand_promise")}</h4>
              <p className='text-gray-700'>{t("brand_promise_details")}</p>
            </div>
          </div>
        </section>

        <section className='bg-white p-8 rounded-lg shadow-lg mb-8'>
          <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("section_services")}</h3>
          <ul className='grid md:grid-cols-2 gap-8 text-gray-700'>
            <li>
              <span className='font-semibold'>{t("cat_upholstery")}:</span>{" "}
              {t("cat_upholstery_details")}
            </li>
            <li>
              <span className='font-semibold'>{t("cat_speed")}:</span> {t("cat_speed_details")}
            </li>
            <li>
              <span className='font-semibold'>{t("cat_eco")}:</span> {t("cat_eco_details")}
            </li>
            <li>
              <span className='font-semibold'>{t("cat_stains")}:</span> {t("cat_stains_details")}
            </li>
          </ul>
        </section>

        <section id='contacts' className='bg-white p-8 rounded-lg shadow-lg'>
          <h3 className='text-2xl font-bold text-gray-800 mb-4'>{t("label_contact")}</h3>
          <p className='text-gray-700'>
            <span>{t("label_email")}: </span>
            <a
              className='text-blue-500 hover:text-blue-700'
              href='mailto: some-email@gmail.com'
              target='_blank'
            >
              some-email@gmail.com
            </a>
          </p>
          <p className='text-gray-700'>
            <span>{t("label_phone")}: </span>
            <a className='text-blue-500 hover:text-blue-700' href='tel:+123456789' target='_blank'>
              +123456789
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
