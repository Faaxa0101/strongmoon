import { Helmet } from 'react-helmet-async';

export default function HubSpotTracking() {
  return (
    <Helmet>
      <script type="text/javascript" id="hs-script-loader" async defer src="//js-na2.hs-scripts.com/246205545.js" />
    </Helmet>
  );
}
