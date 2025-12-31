import { StyleSheet } from 'react-native';
import { colors } from '../../theme/color';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 260,
    backgroundColor: '#DADADA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 36,
    fontWeight: '500',
    marginBottom: 20,
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#C0C0C0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    width: 30,
    height: 30,
    tintColor: '#555',
  },
  form: {
    flex: 1, // ✅ required
    padding: 20,
    justifyContent: 'space-between', // ✅ pushes guest to bottom
  },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    // marginBottom: 15,
    color: colors.textDark,
  },
  forgot: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: colors.textLight,
    fontSize: 13,
  },

  signInBtn: {
    backgroundColor: colors.primary,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24, // important for right-aligned buttons
    marginTop: 10,
    alignSelf: 'flex-end', //  key line
  },

  signInText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // ✅ center horizontally
    alignItems: 'flex-end',
    marginTop: 12, // spacing exactly like image
  },
  textLight: {
    color: colors.textLight,
  },
  signupText: {
    color: colors.textLight,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 50,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  orText: {
    marginHorizontal: 10,
    color: colors.textLight,
    fontSize: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  guest: {
    alignItems: 'flex-end',
  },
  guestText: {
    color: colors.textLight,
    fontSize: 13,
  },
});
