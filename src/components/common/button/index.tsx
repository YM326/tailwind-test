'use client';

import { ButtonHTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import Spinner from '@components/common/spinner';
import styles from './button.module.css';

export type ButtonVariant = 'primary' | 'dark';
export type ButtonStyle = 'fill' | 'outline';
export type ButtonSize = 'big' | 'medium' | 'small';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  buttonStyle?: ButtonStyle;
  buttonSize?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
  inProgress?: boolean;
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    buttonStyle = 'fill',
    buttonSize = 'medium',
    className,
    children,
    inProgress = false,
    disabled,
    ...rest
  } = props;

  return (
    <>
      <button
        className={`${styles.buttonPrimary} ${styles.buttonFill} flex items-start justify-center border-4 cursor-pointer hover:transition-colors hover:duration-200`}
        disabled={disabled || inProgress}
        {...rest}
      >
        {inProgress ? <Spinner size={20} /> : <div className={'button-inner'}>{children}</div>}
      </button>
    </>
  );
}
