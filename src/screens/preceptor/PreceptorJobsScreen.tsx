import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { mockPreceptorJobs, PreceptorJob } from '../../data/preceptorData';

interface Props {
  onCreateJob: () => void;
  onViewJob: (job: PreceptorJob) => void;
}

export default function PreceptorJobsScreen({ onCreateJob, onViewJob }: Props) {
  const [searchValue, setSearchValue] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', count: mockPreceptorJobs.length },
    { id: 'active', label: 'Active', count: mockPreceptorJobs.filter(j => j.status === 'active').length },
    { id: 'paused', label: 'Paused', count: mockPreceptorJobs.filter(j => j.status === 'paused').length },
    { id: 'closed', label: 'Closed', count: mockPreceptorJobs.filter(j => j.status === 'closed').length },
  ];

  const totalApplicants = mockPreceptorJobs.reduce((acc, job) => acc + job.applicantsCount, 0);
  const urgentJobs = mockPreceptorJobs.filter(j => j.urgency === 'urgent').length;

  const filteredJobs = mockPreceptorJobs.filter(job => {
    const matchesSearch = searchValue === '' ||
      job.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      job.company.toLowerCase().includes(searchValue.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    return matchesSearch && job.status === activeFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return { bg: '#DCFCE7', text: '#166534' };
      case 'paused': return { bg: '#FEF3C7', text: '#A16207' };
      case 'closed': return { bg: '#F3F4F6', text: '#6B7280' };
      default: return { bg: '#F3F4F6', text: '#6B7280' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Job Postings</Text>
            <Text style={styles.headerSubtitle}>Manage your open positions</Text>
          </View>
          <TouchableOpacity style={styles.createBtn} onPress={onCreateJob}>
            <Ionicons name="add" size={20} color="#FFF" />
            <Text style={styles.createBtnText}>Post Job</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={styles.statIcon}>
              <Ionicons name="briefcase" size={18} color="#3B82F6" />
            </View>
            <View>
              <Text style={styles.statValue}>{mockPreceptorJobs.length}</Text>
              <Text style={styles.statLabel}>Total Jobs</Text>
            </View>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#F0FDF4' }]}>
              <Ionicons name="people" size={18} color="#10B981" />
            </View>
            <View>
              <Text style={styles.statValue}>{totalApplicants}</Text>
              <Text style={styles.statLabel}>Applicants</Text>
            </View>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#FEF2F2' }]}>
              <Ionicons name="flash" size={18} color="#EF4444" />
            </View>
            <View>
              <Text style={styles.statValue}>{urgentJobs}</Text>
              <Text style={styles.statLabel}>Urgent</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Search & Filters */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search job postings..."
            placeholderTextColor="#9CA3AF"
            value={searchValue}
            onChangeText={setSearchValue}
          />
          {searchValue !== '' && (
            <TouchableOpacity onPress={() => setSearchValue('')}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersRow}
        >
          {filters.map(filter => {
            const isActive = activeFilter === filter.id;
            return (
              <TouchableOpacity
                key={filter.id}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setActiveFilter(filter.id)}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {filter.label}
                </Text>
                <View style={[styles.filterCount, isActive && styles.filterCountActive]}>
                  <Text style={[styles.filterCountText, isActive && styles.filterCountTextActive]}>
                    {filter.count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Jobs List */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredJobs.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons name="briefcase-outline" size={40} color="#CBD5E1" />
            </View>
            <Text style={styles.emptyTitle}>No jobs found</Text>
            <Text style={styles.emptyText}>Try adjusting your search or filters</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={onCreateJob}>
              <Ionicons name="add" size={18} color="#FFF" />
              <Text style={styles.emptyBtnText}>Post Your First Job</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredJobs.map((job, index) => {
            const statusColor = getStatusColor(job.status);
            return (
              <TouchableOpacity
                key={job.id}
                style={styles.jobCard}
                onPress={() => onViewJob(job)}
                activeOpacity={0.7}
              >
                {/* Job Header */}
                <View style={styles.jobHeader}>
                  <View style={styles.jobIconContainer}>
                    <View style={[styles.jobIcon, job.urgency === 'urgent' && styles.jobIconUrgent]}>
                      <Ionicons 
                        name="briefcase" 
                        size={20} 
                        color={job.urgency === 'urgent' ? '#EF4444' : '#3B82F6'} 
                      />
                    </View>
                    {job.urgency === 'urgent' && (
                      <View style={styles.urgentDot} />
                    )}
                  </View>
                  <View style={styles.jobInfo}>
                    <View style={styles.jobTitleRow}>
                      <Text style={styles.jobTitle} numberOfLines={1}>{job.title}</Text>
                      {job.urgency === 'urgent' && (
                        <View style={styles.urgentBadge}>
                          <Ionicons name="flash" size={10} color="#EF4444" />
                          <Text style={styles.urgentText}>Urgent</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.jobCompany}>{job.company}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
                    <Text style={[styles.statusText, { color: statusColor.text }]}>
                      {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                    </Text>
                  </View>
                </View>

                {/* Job Meta */}
                <View style={styles.jobMeta}>
                  <View style={styles.metaItem}>
                    <Ionicons name="location-outline" size={14} color="#9CA3AF" />
                    <Text style={styles.metaText}>{job.location}</Text>
                  </View>
                  <View style={styles.metaDot} />
                  <View style={styles.metaItem}>
                    <Ionicons name="cash-outline" size={14} color="#9CA3AF" />
                    <Text style={styles.metaText}>{job.salary}</Text>
                  </View>
                </View>

                {/* Job Footer */}
                <View style={styles.jobFooter}>
                  <View style={styles.applicantsContainer}>
                    <View style={styles.applicantsAvatars}>
                      {[...Array(Math.min(3, job.applicantsCount))].map((_, i) => (
                        <View key={i} style={[styles.applicantAvatar, { marginLeft: i > 0 ? -8 : 0, zIndex: 3 - i }]}>
                          <Text style={styles.applicantAvatarText}>
                            {String.fromCharCode(65 + i)}
                          </Text>
                        </View>
                      ))}
                    </View>
                    <Text style={styles.applicantsText}>
                      {job.applicantsCount} applicant{job.applicantsCount !== 1 ? 's' : ''}
                    </Text>
                  </View>
                  <View style={styles.footerRight}>
                    <Ionicons name="time-outline" size={12} color="#9CA3AF" />
                    <Text style={styles.postedText}>{job.postedAt}</Text>
                  </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="eye-outline" size={16} color="#3B82F6" />
                    <Text style={styles.actionBtnText}>View</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="create-outline" size={16} color="#3B82F6" />
                    <Text style={styles.actionBtnText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="people-outline" size={16} color="#3B82F6" />
                    <Text style={styles.actionBtnText}>Applicants</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={onCreateJob} activeOpacity={0.9}>
        <LinearGradient colors={['#3B82F6', '#1E40AF']} style={styles.fabGradient}>
          <Ionicons name="add" size={26} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  
  // Header
  header: {
    backgroundColor: '#FFF',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  createBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 16,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 8,
  },

  // Search Section
  searchSection: {
    padding: 16,
    backgroundColor: '#FFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#1E293B',
  },
  filtersRow: {
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  filterChipActive: {
    backgroundColor: '#3B82F6',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFF',
  },
  filterCount: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  filterCountActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  filterCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  filterCountTextActive: {
    color: '#FFF',
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
  },
  emptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },

  // Job Card
  jobCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  jobIconContainer: {
    position: 'relative',
    marginRight: 12,
  },
  jobIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobIconUrgent: {
    backgroundColor: '#FEF2F2',
  },
  urgentDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  jobInfo: {
    flex: 1,
  },
  jobTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  urgentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  urgentText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#EF4444',
  },
  jobCompany: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // Job Meta
  jobMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#64748B',
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 10,
  },

  // Job Footer
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  applicantsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  applicantsAvatars: {
    flexDirection: 'row',
  },
  applicantAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  applicantAvatarText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#3B82F6',
  },
  applicantsText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#3B82F6',
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  postedText: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 10,
    backgroundColor: '#F0F7FF',
    borderRadius: 10,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#3B82F6',
  },

  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    borderRadius: 28,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
