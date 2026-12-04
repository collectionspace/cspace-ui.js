import React from 'react';
import { createRenderer } from 'react-test-renderer/shallow';
import ImageContainer from '../../../../src/containers/media/ImageContainer';
import { BaseBlobImage as BlobImage } from '../../../../src/components/media/BlobImage';

chai.should();

describe('BlobImage', () => {
  const intl = {
    formatDate: () => null,
    formatTime: () => null,
    formatRelative: () => null,
    formatNumber: () => null,
    formatPlural: () => null,
    formatMessage: () => null,
    formatHTMLMessage: () => null,
    now: () => null,
  };

  it('should render as an ImageContainer', () => {
    const shallowRenderer = createRenderer();

    shallowRenderer.render(<BlobImage csid="1234" derivative="Small" intl={intl} />);

    const result = shallowRenderer.getRenderOutput();

    result.type.should.equal(ImageContainer);
  });

  it('should insert the csid and derivative name into the img src url', () => {
    const shallowRenderer = createRenderer();

    shallowRenderer.render(<BlobImage csid="1234" derivative="Small" intl={intl} />);

    const result = shallowRenderer.getRenderOutput();

    result.props.src.should.equal('blobs/1234/derivatives/Small/content');
  });

  it('should fall back to identificationNumber if altText is not present', () => {
    let observedValues;
    const defaultAltText = 'defaultAltText';
    const intlWithFormat = {
      formatMessage: (message, values) => {
        observedValues = values;
        return defaultAltText;
      },
    };

    const shallowRenderer = createRenderer();
    shallowRenderer.render(
      <BlobImage csid="1234" derivative="Small" intl={intlWithFormat} identificationNumber="id" />,
    );

    const result = shallowRenderer.getRenderOutput();

    result.props.alt.should.equal(defaultAltText);
    observedValues.derivative.should.equal('Small');
    observedValues.id.should.equal('id');
  });
});
