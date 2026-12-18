import { html, css } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { HaClimateComponent } from '../base-classes/ha-climate-component.js';
import sharedStyles from '../styles/shared-styles.js';
import { flame, coals } from '../util/mdi-util.js';
import { ONLIGHT, OFF, HOT, rgba} from '../util/color-util.js';
import './thermostat-panel.js';
import './aux-mode-controls.js';
import './offset-slider.js';

export class FireplaceDisplayPanel extends HaClimateComponent {

/********************************************** getter & setter logic *************************************************/

getFlameMode() {
    return this.getStateState(this.getEntityId('flame'));
}

getCoalsMode() {
    return this.getStateState(this.getEntityId('coals'));
}


/********************************************** interactive logic *****************************************************/

toggleCoals() {
    const entityId = this.getEntityId('coals');
    const data = { entity_id: entityId }
    this.callService('light', 'toggle', data)
}

toggleFlame() {
    const entityId = this.getEntityId('flame');
    const data = { entity_id: entityId }
    this.callService('switch', 'toggle', data)
}


/********************************************** html logic ************************************************************/

    flameButton() {
        return html`<div class = "flame outlined" 
                style = ${styleMap(this.getFlameStyles())}
                @click=${() => this.toggleFlame()}>
                    <ha-svg-icon .path=${flame}></ha-svg-icon>
            </div>`;
    }

    coalsButton() {
        return html`<div class = "coals outlined" 
                style = ${styleMap(this.getCoalsStyles())}
                @click=${() => this.toggleCoals()}>
                    <ha-svg-icon .path=${coals}></ha-svg-icon>
                    <ha-svg-icon .path=${coals}></ha-svg-icon>
                    <ha-svg-icon .path=${coals}></ha-svg-icon>
            </div>`;
    }

    render() {
        if (this.isInitialized()) {
            return html`
                <div class = "heading"> Display </div>
                ${this.flameButton()}
                ${this.coalsButton()}
                `
        }
    }

/********************************************** style logic ***********************************************************/

    getFlameStyles() {
        let styles = {};
        if (this.getFlameMode() === 'off') {
            styles['color'] = rgba(OFF, 1);
        } else {
            styles['background-color'] = rgba(ONLIGHT, 0.5);
        }
        return styles;
    }

    getCoalsStyles() {
        let styles = {};
        if (this.getCoalsMode() === 'off') {
            styles['color'] = rgba(OFF, 1);
        } else {
            styles['background-color'] = rgba(ONLIGHT, 0.5);
        }
        return styles;
    }


    static styles = [sharedStyles, css`

        :host {
            display: flex;
            flex-flow: column nowrap;
            padding: var(--fd-padding, 10px);
            padding-top: var(--fd-padding-top, 0px);
            gap: var(--fd-gap, 10px);
        }

        .heading {
            display: flex;
            flex-flow: row nowrap;
            font-size: var(--fdh-font-size, var(--normal-font));
            font-weight: var(--fdh-font-weight, 500);
            justify-content: center;
            align-items: center;
            margin-bottom: var(--fdh-margin-bottom, -10px);
        }

        .flame {
            padding: var(--fdf-padding, 5px);
            --mdc-icon-size: var(--fdf-mdc-icon-size, 100px);
        }

        .coals {
            display: flex;
            flex-flow: row nowrap;
            justify-content: space-around;
            --mdc-icon-size: var(--fdc-mdc-icon-size, 30px);
        }

    `];

}

customElements.define("fireplace-display-panel", FireplaceDisplayPanel);