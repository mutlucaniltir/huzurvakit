import {t} from '@lingui/macro';
import {
  ScrollView,
  IScrollViewProps,
  FormControl,
  Text,
  Divider,
} from 'native-base';
import {useCallback, useState} from 'react';
import {ToastAndroid} from 'react-native';
import pkg from '@/../package.json';
import {SafeArea} from '@/components/safe_area';
import {settings} from '@/store/settings';

export function AboutSettings(props: IScrollViewProps) {
  const [tCount, setTCount] = useState(0);

  const handleT = useCallback(() => {
    setTCount(tCount + 1);
    if (tCount === 5) {
      settings.setState({DEV_MODE: true});
      ToastAndroid.show('Dev Mode Enabled', ToastAndroid.SHORT);
    }
  }, [setTCount, tCount]);

  return (
    <SafeArea>
      <ScrollView p="4" _contentContainerStyle={{paddingBottom: 40}} {...props}>
        <FormControl mb="3">
          <FormControl.Label m="0" onTouchStart={handleT}>
            {t`Version`}:
          </FormControl.Label>
          <Text fontSize="lg">{pkg.version}</Text>
        </FormControl>
        <FormControl mb="3">
          <FormControl.Label m="0">{t`Developer`}:</FormControl.Label>
          <Text fontSize="lg">orontes consulting</Text>
        </FormControl>
        <FormControl mb="3">
          <FormControl.Label m="0">{t`Website`}:</FormControl.Label>
          <Text dataDetectorType={'link'}>
            https://orontes.consulting
          </Text>
        </FormControl>
        <Divider my="3"></Divider>
        <FormControl mb="3">
          <Text>
            {t({
              id: 'about.credits.google',
              message: `Most of the icons used in this app are from Google Material Icons.`,
            })}
          </Text>
        </FormControl>
      </ScrollView>
    </SafeArea>
  );
}
