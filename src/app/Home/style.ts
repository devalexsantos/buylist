import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ececec',
    alignItems: 'center',
    paddingTop: 62,
    padding: 24,
    gap: 16
  },
  logo: {
    height: 34,
    width: 134
  },
  form: {
    marginTop: 32,
    width: '100%',
    gap: 16
  },
  content: {
    flex: 1,
    width: '100%',
    padding: 24,
    gap: 16,
    backgroundColor: "#fff",
    borderRadius: 24,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6Ec"
  },
  filtersContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  clearText: {
    color: '#FF3B30',
    fontSize: 12,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  list: {
    flex: 1,
    marginBottom: 34,
    gap: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#E4E6Ec',
    marginVertical: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: 'bold',
    lineHeight: 20,
    marginTop: 48,
  }
});
