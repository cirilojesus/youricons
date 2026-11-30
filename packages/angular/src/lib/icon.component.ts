import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  EnvironmentProviders,
  InjectionToken,
  Input,
  computed,
  inject,
  input,
  makeEnvironmentProviders,
} from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import type { YiCorners, YiIconData, YiVariant, YiWeight } from './types';
import { toSvg } from './render.generated';
import { yiAllIcons } from './icons.generated';

/** Registro de iconos disponibles por nombre para <yi-icon name="...">. */
export const YI_ICONS = new InjectionToken<YiIconData[][]>('YI_ICONS');

/**
 * Registra iconos para usarlos por nombre con <yi-icon>. Solo los iconos registrados entran en el bundle.
 * bootstrapApplication(App, { providers: [provideYourIcons(yiHome, yiSearch)] })
 */
export function provideYourIcons(...icons: YiIconData[]): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: YI_ICONS, useValue: icons, multi: true }]);
}

const HOST = { class: 'yi-icon', style: 'display:inline-flex;vertical-align:-0.125em;line-height:0', '[innerHTML]': 'svg()' };

@Directive()
abstract class IconBase {
  private readonly sanitizer = inject(DomSanitizer);
  readonly size = input<number | string>(24);
  readonly color = input('currentColor');
  /** outline | solid | duotone | pixel | sketch | ink | bubble | shadow | 3d | neon | gradient */
  readonly variant = input<YiVariant>();
  /** 'thin' | 'light' | 'regular' | 'bold' | 'heavy' o un número (ancho de trazo, 2 = normal) */
  readonly weight = input<YiWeight>();
  /** 'sharp' | 'round' | 'soft' | 'rounder' */
  readonly corners = input<YiCorners>();
  readonly secondaryColor = input<string>();
  readonly secondaryOpacity = input<number>();
  /** Texto accesible. Sin título el icono es decorativo (aria-hidden). */
  readonly title = input<string>();
  protected abstract data(): YiIconData | null | undefined;
  // los datos son nuestros (no vienen del usuario), así que el SVG es de confianza
  readonly svg = computed<SafeHtml>(() => {
    const icon = this.data();
    if (!icon) return '';
    return this.sanitizer.bypassSecurityTrustHtml(
      toSvg(icon, {
        size: this.size(), color: this.color(), variant: this.variant(), weight: this.weight(), corners: this.corners(),
        secondaryColor: this.secondaryColor(), secondaryOpacity: this.secondaryOpacity(), title: this.title(),
      }),
    );
  });
}

/**
 * Un solo componente para todos los iconos, sin registrar nada:
 * <y-icon name="home" variant="duotone" weight="bold" corners="sharp" size="24" />
 * Incluye los datos de todos los iconos; para bundles mínimos usa <yi-icon [icon]="yiHome">.
 */
@Component({ selector: 'y-icon', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, host: HOST, template: '' })
export class YIconComponent extends IconBase {
  readonly name = input.required<string>();
  private static all?: Map<string, YiIconData>;
  protected data = computed(() => {
    YIconComponent.all ??= new Map(yiAllIcons.map((ic) => [ic.n, ic]));
    return YIconComponent.all.get(this.name());
  });
}

/**
 * <yi-icon [icon]="yiHome" />            (import directo, tree-shakeable)
 * <yi-icon name="home" />                (requiere provideYourIcons(yiHome))
 */
@Component({ selector: 'yi-icon', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, host: HOST, template: '' })
export class YiIconComponent extends IconBase {
  private readonly registry = inject(YI_ICONS, { optional: true });
  readonly icon = input<YiIconData>();
  readonly name = input<string>();
  protected data = computed(() => {
    const icon = this.icon();
    if (icon) return icon;
    const name = this.name();
    if (!name) return null;
    const found = this.registry?.flat().find((ic) => ic.n === name);
    if (!found && typeof ngDevMode !== 'undefined' && ngDevMode) {
      console.warn(`[youricons] Icono "${name}" no registrado. Añádelo con provideYourIcons() o usa <y-icon>.`);
    }
    return found;
  });
}

/** Icono por fuente: <yi-font-icon name="home" variant="solid" weight="bold" />. Requiere youricons/css en styles. */
@Component({
  selector: 'yi-font-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<i [class]="cls" [style.font-size]="fontSize" [style.color]="color" aria-hidden="true"></i>`,
})
export class YiFontIconComponent {
  @Input({ required: true }) name!: string;
  @Input() size?: number | string;
  @Input() color?: string;
  @Input() variant?: YiVariant;
  @Input() weight?: Exclude<YiWeight, number>;
  get cls(): string {
    const v = this.variant;
    return 'yi yi-' + this.name + (v && v !== 'outline' ? ' yi-' + v : '') +
      (this.weight && this.weight !== 'regular' ? ' yi-' + this.weight : '');
  }
  get fontSize(): string | null {
    return this.size == null ? null : typeof this.size === 'number' ? `${this.size}px` : this.size;
  }
}

declare const ngDevMode: boolean | undefined;
