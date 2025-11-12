// src/screens/WalletScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Card, PrimaryButton, SecondaryButton } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const transactions = [
  {
    id: '1',
    type: 'debit',
    title: 'Consultation with Dr. Sarah Williams',
    amount: -50,
    date: 'Nov 4, 2025',
    time: '10:30 AM',
  },
  {
    id: '2',
    type: 'credit',
    title: 'Wallet Recharge',
    amount: 100,
    date: 'Nov 3, 2025',
    time: '02:15 PM',
  },
  {
    id: '3',
    type: 'debit',
    title: 'Birth Chart Report',
    amount: -25,
    date: 'Nov 2, 2025',
    time: '04:20 PM',
  },
  {
    id: '4',
    type: 'credit',
    title: 'Wallet Recharge',
    amount: 50,
    date: 'Nov 1, 2025',
    time: '11:00 AM',
  },
];

const rechargeAmounts = [50, 100, 200, 500, 1000];

export default function WalletScreen({ navigation }) {
  const [balance] = useState(175);
  const [showRecharge, setShowRecharge] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(100);

  return (
    <View style={styles.container}>
      <Header
        title="Wallet"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        hideRight
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Card */}
        <Card style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>
          <View style={styles.balanceActions}>
            <TouchableOpacity
              style={styles.balanceButton}
              onPress={() => setShowRecharge(!showRecharge)}
            >
              <Feather name="plus-circle" size={20} color={colors.accent} />
              <Text style={styles.balanceButtonText}>Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.balanceButton}>
              <Feather name="send" size={20} color={colors.accent} />
              <Text style={styles.balanceButtonText}>Withdraw</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Recharge Section */}
        {showRecharge && (
          <Card style={styles.rechargeCard}>
            <Text style={styles.rechargeTitle}>Select Amount</Text>
            <View style={styles.amountsGrid}>
              {rechargeAmounts.map((amount) => (
                <TouchableOpacity
                  key={amount}
                  style={[
                    styles.amountChip,
                    selectedAmount === amount && styles.amountChipActive
                  ]}
                  onPress={() => setSelectedAmount(amount)}
                >
                  <Text style={[
                    styles.amountText,
                    selectedAmount === amount && styles.amountTextActive
                  ]}>
                    ${amount}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <PrimaryButton
              title={`Add $${selectedAmount}`}
              onPress={() => {}}
              style={styles.rechargeButton}
            />
          </Card>
        )}

        {/* Transaction History */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Transaction History</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {transactions.map((transaction) => (
            <Card key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionRow}>
                <View style={[
                  styles.transactionIcon,
                  transaction.type === 'credit' ? styles.creditIcon : styles.debitIcon
                ]}>
                  <Feather
                    name={transaction.type === 'credit' ? 'arrow-down-left' : 'arrow-up-right'}
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>{transaction.title}</Text>
                  <Text style={styles.transactionDate}>
                    {transaction.date} • {transaction.time}
                  </Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'credit' ? styles.creditAmount : styles.debitAmount
                ]}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount)}
                </Text>
              </View>
            </Card>
          ))}
        </View>

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  balanceCard: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  balanceLabel: {
    ...textStyles.body,
    color: colors.textCaption,
    marginBottom: spacing.sm,
  },
  balanceAmount: {
    ...textStyles.h1,
    fontSize: 48,
    color: colors.accent,
    marginBottom: spacing.lg,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  balanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.md,
  },
  balanceButtonText: {
    ...textStyles.body,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  rechargeCard: {
    marginBottom: spacing.lg,
  },
  rechargeTitle: {
    ...textStyles.h2,
    marginBottom: spacing.md,
  },
  amountsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  amountChip: {
    width: '30%',
    paddingVertical: spacing.md,
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  amountChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  amountText: {
    ...textStyles.body,
    fontWeight: '700',
  },
  amountTextActive: {
    color: colors.secondary,
  },
  rechargeButton: {
    marginTop: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...textStyles.h2,
  },
  viewAllText: {
    ...textStyles.body,
    color: colors.accent,
    fontWeight: '600',
  },
  transactionCard: {
    marginBottom: spacing.sm,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  creditIcon: {
    backgroundColor: '#10B981',
  },
  debitIcon: {
    backgroundColor: '#EF4444',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    ...textStyles.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  transactionDate: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  transactionAmount: {
    ...textStyles.body,
    fontWeight: '700',
  },
  creditAmount: {
    color: '#10B981',
  },
  debitAmount: {
    color: '#EF4444',
  },
});
