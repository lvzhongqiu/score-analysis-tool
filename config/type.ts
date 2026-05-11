type IBreadcrumb = {
  label: string;
  backIcon?: boolean;
  backUrl?: string;
  matchUrl?: string;
};
export type IMenuItem = {
  label: React.ReactNode | object;
  key: React.Key;
  permissions?: string[];
  icon?: string | React.ReactNode;
  children?: IMenuItem[];
  type?: 'group';
};

export type IRoute =
  | {
      component?: string | undefined;
      layout?: false | undefined;
      path?: string | undefined;
      redirect?: string | undefined;
      routes?: IRoute[];
      wrappers?: Array<string> | undefined;

      activeMenu?: string;
      breadcrumb?: IBreadcrumb | ((location: Location) => IBreadcrumb);
    }
  | { [x: string]: any };
