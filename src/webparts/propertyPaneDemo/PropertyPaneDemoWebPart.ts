import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {PropertyPaneTextField, PropertyPaneToggle} from '@microsoft/sp-property-pane';
import { type IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';


import * as strings from 'PropertyPaneDemoWebPartStrings';
import PropertyPaneDemo from './components/PropertyPaneDemo';
import { IPropertyPaneDemoProps } from './components/IPropertyPaneDemoProps';

export interface IPropertyPaneDemoWebPartProps {
  title: string;
  showEmail: boolean;
}

export default class PropertyPaneDemoWebPart extends BaseClientSideWebPart<IPropertyPaneDemoWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IPropertyPaneDemoProps> = React.createElement(
      PropertyPaneDemo,
      {
        title: this.properties.title,
        showEmail: this.properties.showEmail,
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    return Promise.resolve();
  }






  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('title', {
                  label: 'Title'
                }),
                PropertyPaneToggle('showEmail', {
                  label: 'Show Email'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
