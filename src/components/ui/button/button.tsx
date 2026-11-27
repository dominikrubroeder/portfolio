import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { cloneElement } from 'react';

import NextLink from 'next/link';

import { ArrowUpRightIcon } from '@heroicons/react/16/solid';
import { useTranslations } from 'next-intl';

import type { ButtonProps } from '@/components/ui/button';
import { extractEmail, extractPhoneNumber } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip';

import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export function Button({
  variant = 'contained-primary',
  size = 'medium',
  href,
  target,
  download,
  hideExternalIndicator,
  className,
  children,
  customIcon,
  iconOnly,
  label,
  prefetch,
  localized = true,
  locale,
  ...rest
}: ButtonProps) {
  const t = useTranslations('Ui');

  const classNames = cn(
    'interactive select-none group [&>svg]:shrink-0 [html[data-theme=wireframe][data-theme-color=foreground]_&>svg]:text-current decoration-none relative inline-flex shrink-0 items-center justify-center motion-safe:transition-[color,background-color,border-radius,scale] motion-safe:duration-300 motion-safe:ease-interactive',
    variant.includes('contained') &&
      "in-data-[theme=wireframe]:rounded-(--sketch-button-radius)! in-data-[theme=wireframe]:before:pointer-events-none in-data-[theme=wireframe]:before:absolute in-data-[theme=wireframe]:before:-inset-0.5 in-data-[theme=wireframe]:before:-rotate-1 in-data-[theme=wireframe]:before:rounded-(--sketch-button-outline-radius) in-data-[theme=wireframe]:before:border-2 in-data-[theme=wireframe]:before:border-foreground in-data-[theme=wireframe]:before:content-['']",
    variant === 'contained-primary' &&
      'bg-primary text-primary-foreground hover:bg-primary-hover',
    variant === 'contained-foreground' &&
      'bg-muted text-foreground hover:bg-muted-hover',
    variant === 'contained-muted' &&
      'bg-muted text-muted-foreground hover:bg-muted-hover hover:text-foreground',
    variant === 'contained-white' && 'bg-white text-primary',
    variant?.includes('ghost') &&
      "relative rounded-2xl z-10 after:absolute after:inset-0 after:-z-10 after:rounded-2xl after:will-change-transform after:motion-safe:scale-80 after:bg-primary/10 after:opacity-0 after:motion-safe:transition-[scale,opacity] after:motion-safe:duration-300 after:motion-safe:ease-interactive after:content-[''] in-data-[theme=wireframe]:after:rounded-(--sketch-button-outline-radius) in-data-[theme=wireframe]:after:border-2 in-data-[theme=wireframe]:after:border-foreground active:text-foreground active:after:scale-100 hover:after:scale-100 active:after:opacity-100 hover:after:opacity-100 active:text-foreground",
    variant === 'ghost-primary' && 'text-primary-text',
    variant === 'ghost-foreground' && 'text-foreground',
    variant === 'ghost-muted' && 'text-muted-foreground hover:text-foreground',
    variant.includes('text') &&
      "p-0! min-h-0! in-data-[theme=wireframe]:after:pointer-events-none in-data-[theme=wireframe]:after:absolute in-data-[theme=wireframe]:after:inset-x-0 in-data-[theme=wireframe]:after:-bottom-1 in-data-[theme=wireframe]:after:h-2 in-data-[theme=wireframe]:after:bg-current in-data-[theme=wireframe]:after:opacity-0 in-data-[theme=wireframe]:after:[mask-image:var(--sketch-hr-line)] in-data-[theme=wireframe]:after:[mask-size:100%_100%] in-data-[theme=wireframe]:after:motion-safe:transition-opacity in-data-[theme=wireframe]:after:content-[''] in-data-[theme=wireframe]:hover:after:opacity-100",
    variant === 'text-primary' &&
      'text-primary-text hover:text-primary-text-hover',
    variant === 'text-foreground' && 'text-foreground hover:text-primary-text',
    variant === 'text-muted' && 'text-muted-foreground hover:text-foreground',
    variant.includes('link') && 'underline p-0! min-h-0!',
    variant === 'link-muted' && 'text-muted-foreground hover:text-foreground',
    variant === 'link-foreground' && 'text-foreground hover:text-primary-text',
    variant === 'link-primary' &&
      'text-primary-text hover:text-primary-text-hover',
    size === 'tiny' &&
      'min-h-6 min-w-6 rounded-2xl hover:rounded-xl text-xs py-1 px-1 gap-1 [&>svg]:size-3.5',
    size === 'small' &&
      ' min-h-8 min-w-8 rounded-2xl hover:rounded-xl text-sm py-1 px-2 gap-1 [&>svg]:size-3.5',
    size === 'medium' &&
      'min-h-11 min-w-11 rounded-2xl hover:rounded-xl text-base py-2 px-3 gap-2 [&>svg]:size-5',
    size === 'large' &&
      'min-h-11 min-w-11 rounded-2xl hover:rounded-xl text-lg py-2 px-3.5 gap-2 [&>svg]:size-6',
    className
  );

  const isMail = href?.includes('mailto');
  const isPhone = href?.includes('tel');
  const isDownload = !!download;
  const isExternal = href?.includes('https') || href?.includes('.pdf');

  const email = isMail ? extractEmail({ input: href }) : undefined;
  const phoneNumber = isPhone ? extractPhoneNumber({ input: href }) : undefined;
  const contactLabel = isMail
    ? t('writeEmail', { email: email ?? '' })
    : isPhone
      ? t('call', { phone: phoneNumber ?? '' })
      : undefined;

  // Icon-only: `label` is the accessible name and the tooltip text. Buttons
  // with visible text keep it as their name and are never overridden.
  const iconLabel = iconOnly
    ? (label ?? rest['aria-label'] ?? contactLabel)
    : undefined;

  if (process.env.NODE_ENV !== 'production' && iconOnly && !iconLabel) {
    console.warn('Button: `iconOnly` buttons need a `label`.');
  }

  // Icon-only buttons explain their action in a tooltip. No native `title`
  // is set, so there is no double tooltip.
  const compose = (element: ReactElement, content: ReactNode) =>
    iconLabel ? (
      <Tooltip content={iconLabel} render={element}>
        {content}
      </Tooltip>
    ) : (
      cloneElement(element, undefined, content)
    );

  if (isDownload) {
    return compose(
      <a
        {...rest}
        href={href}
        aria-label={iconLabel ?? rest['aria-label']}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames}
      />,
      children
    );
  }

  if (href && (isMail || isPhone)) {
    return compose(
      <a
        {...rest}
        href={href}
        aria-label={iconLabel ?? rest['aria-label']}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames}
      />,
      children
    );
  }

  if (isExternal)
    return compose(
      <a
        {...rest}
        href={href}
        aria-label={
          iconLabel
            ? t('opensInNewTabLabel', { label: iconLabel })
            : rest['aria-label']
        }
        target="_blank"
        rel={rest.rel ?? 'noopener noreferrer'}
        className={classNames}
      />,
      <>
        {children}
        {!hideExternalIndicator && !customIcon && <ArrowUpRightIcon />}
        {!iconOnly && <span className="sr-only"> {t('opensInNewTab')}</span>}
      </>
    );

  if (href)
    return compose(
      localized ? (
        <Link
          {...rest}
          // Typed to the known routes; any other path passes through unchanged.
          href={href as ComponentProps<typeof Link>['href']}
          locale={locale}
          prefetch={prefetch}
          aria-label={iconLabel ?? rest['aria-label']}
          target={target}
          className={classNames}
        />
      ) : (
        <NextLink
          {...rest}
          href={href}
          prefetch={prefetch}
          aria-label={iconLabel ?? rest['aria-label']}
          target={target}
          className={classNames}
        />
      ),
      children
    );

  return compose(
    <button
      {...rest}
      aria-label={iconLabel ?? rest['aria-label']}
      className={classNames}
    />,
    children
  );
}
