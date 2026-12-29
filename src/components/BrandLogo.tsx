interface BrandLogoProps {
  variant?: 'nav' | 'dark';
}

export function BrandLogo({ variant = 'nav' }: BrandLogoProps) {
  const logoSrc = `${import.meta.env.BASE_URL}images/zenrise-logo.jpg`;

  return (
    <span
      className={`brand-logo-frame ${
        variant === 'dark' ? 'brand-logo-frame--dark' : 'brand-logo-frame--nav'
      }`}
    >
      <img
        src={logoSrc}
        alt="Zenrise DigiTech official logo"
        className="brand-logo-img"
        loading="eager"
      />
    </span>
  );
}
