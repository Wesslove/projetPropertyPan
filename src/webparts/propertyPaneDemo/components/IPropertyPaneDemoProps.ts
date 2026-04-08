import {WebPartContext} from '@microsoft/sp-webpart-base';

export interface IPropertyPaneDemoProps {
  title: string;
  showEmail: boolean
  context: WebPartContext;
}
