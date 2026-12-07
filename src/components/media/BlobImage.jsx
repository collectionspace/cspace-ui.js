import React from 'react';
import PropTypes from 'prop-types';
import {
  defineMessages, injectIntl, intlShape, FormattedMessage,
} from 'react-intl';
import ImageContainer from '../../containers/media/ImageContainer';
import { getDerivativePath } from '../../helpers/blobHelpers';

import styles from '../../../styles/cspace-ui/Image.css';

const propTypes = {
  alt: PropTypes.string,
  compact: PropTypes.bool,
  csid: PropTypes.string,
  identificationNumber: PropTypes.string,
  intl: intlShape,
  derivative: PropTypes.string,
};

const defaultProps = {
  alt: '',
  derivative: 'Thumbnail',
  compact: false,
};

const messages = defineMessages({
  notFound: {
    id: 'blob.notFound',
    description: 'Error message when no image can be displayed',
    defaultMessage: 'No Preview Image Available',
  },
  defaultAltText: {
    id: 'blob.defaultAltText',
    description: 'Alt text to display when none exists for a record',
    defaultMessage: '{derivative} for {id}',
  },
});

export function BaseBlobImage(props) {
  const {
    alt,
    csid,
    identificationNumber,
    intl,
    derivative,
    compact,
  } = props;

  // when compact is set, skip rendering altogether
  const renderError = () => {
    if (compact) {
      return null;
    }

    return (
      <div className={styles.noimage}>
        <FormattedMessage {...messages.notFound} />
      </div>
    );
  };

  if (!csid) {
    return renderError();
  }

  const path = getDerivativePath(csid, derivative);

  const imageAltText = (alt && alt.length > 0)
    ? alt
    : intl.formatMessage(messages.defaultAltText, { derivative, id: identificationNumber });

  return (
    <ImageContainer alt={imageAltText} src={path} renderError={renderError} />
  );
}

BaseBlobImage.propTypes = propTypes;
BaseBlobImage.defaultProps = defaultProps;

export default injectIntl(BaseBlobImage);
